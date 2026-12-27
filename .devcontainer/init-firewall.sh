#!/bin/bash
# Egress policy: open internet, but nothing on private/local networks.
# Goal: scraped pages or compromised dependencies must not reach the host PC,
# the home LAN, cloud metadata endpoints, or other containers.
set -euo pipefail
IFS=$'\n\t'

# Destinations that must stay unreachable (IPv4)
BLOCKED_V4=(
  10.0.0.0/8
  172.16.0.0/12
  192.168.0.0/16
  100.64.0.0/10     # CGNAT / Tailscale
  169.254.0.0/16    # link-local, cloud metadata (169.254.169.254)
  192.0.0.0/24
  198.18.0.0/15
  224.0.0.0/4       # multicast
  240.0.0.0/4
)

# --- IPv4 ---
iptables -F
iptables -X
iptables -P INPUT DROP
iptables -P FORWARD DROP
iptables -P OUTPUT ACCEPT

# Loopback and replies to connections we started
iptables -A INPUT -i lo -j ACCEPT
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT
iptables -A OUTPUT -o lo -j ACCEPT

# DNS: only to the resolvers this container is configured with (often a private IP)
while read -r ns; do
  [[ "$ns" =~ ^[0-9.]+$ ]] || continue
  iptables -A OUTPUT -d "$ns" -p udp --dport 53 -j ACCEPT
  iptables -A OUTPUT -d "$ns" -p tcp --dport 53 -j ACCEPT
done < <(awk '$1 == "nameserver" {print $2}' /etc/resolv.conf)

for range in "${BLOCKED_V4[@]}"; do
  iptables -A OUTPUT -d "$range" -j REJECT --reject-with icmp-admin-prohibited
done

# --- IPv6: allow loopback only (blocks v6 LAN/ULA access; sites fall back to IPv4) ---
ip6tables -F
ip6tables -X
ip6tables -P INPUT DROP
ip6tables -P FORWARD DROP
ip6tables -P OUTPUT DROP
ip6tables -A INPUT -i lo -j ACCEPT
ip6tables -A OUTPUT -o lo -j ACCEPT

echo "Firewall rules applied. Verifying..."

fail=0

# Try several sites: a single one can fail for reasons unrelated to the firewall
reached=""
for site in https://www.google.com https://github.com https://example.com; do
  if curl -s --connect-timeout 8 -o /dev/null "$site"; then reached="$site"; break; fi
done
if [ -n "$reached" ]; then
  echo "OK    public internet reachable ($reached)"
else
  echo "FAIL  public internet NOT reachable (tried several sites)"; fail=1
fi

# Default gateway = Docker VM / host side
GATEWAY=$(ip route | awk '/default/ {print $3; exit}')
if [ -n "$GATEWAY" ] && curl -s --connect-timeout 3 -o /dev/null "http://$GATEWAY/"; then
  echo "FAIL  gateway $GATEWAY reachable"; fail=1
else
  echo "OK    gateway ${GATEWAY:-<none>} blocked"
fi

if curl -s --connect-timeout 3 -o /dev/null http://169.254.169.254/; then
  echo "FAIL  metadata endpoint reachable"; fail=1
else
  echo "OK    metadata endpoint blocked"
fi

if getent hosts host.docker.internal >/dev/null; then
  HOSTIP=$(getent hosts host.docker.internal | awk '{print $1; exit}')
  if curl -s --connect-timeout 3 -o /dev/null "http://$HOSTIP/"; then
    echo "FAIL  host.docker.internal ($HOSTIP) reachable"; fail=1
  else
    echo "OK    host.docker.internal ($HOSTIP) blocked"
  fi
fi

exit $fail
