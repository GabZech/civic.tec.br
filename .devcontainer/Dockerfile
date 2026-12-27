FROM node:22-bookworm

ARG TZ
ENV TZ="$TZ"

ARG CLAUDE_CODE_VERSION=latest

# Dev tools, firewall tooling (iptables) and DNS utils
RUN apt-get update && apt-get install -y --no-install-recommends \
  less \
  git \
  procps \
  sudo \
  fzf \
  zsh \
  unzip \
  gnupg2 \
  gh \
  iptables \
  iproute2 \
  dnsutils \
  curl \
  jq \
  nano \
  && apt-get clean && rm -rf /var/lib/apt/lists/*

ENV DEVCONTAINER=true

# Git identity and the gh login (token) live here (volume) so they survive rebuilds
RUN mkdir -p /home/node/.claude /home/node/.git-store && \
  chown -R node:node /home/node/.claude /home/node/.git-store && \
  chmod 700 /home/node/.git-store

# Global npm packages for the non-root user
RUN mkdir -p /usr/local/share/npm-global && chown -R node:node /usr/local/share/npm-global

USER node

ENV NPM_CONFIG_PREFIX=/usr/local/share/npm-global
ENV PATH=$PATH:/usr/local/share/npm-global/bin
ENV SHELL=/bin/zsh
ENV EDITOR=nano
ENV VISUAL=nano

RUN npm install -g @anthropic-ai/claude-code@${CLAUDE_CODE_VERSION}

# The firewall script is root-owned and is the only thing `node` may run as root,
# so code running as `node` cannot loosen the rules.
COPY init-firewall.sh /usr/local/bin/init-firewall.sh
USER root
RUN chmod 0755 /usr/local/bin/init-firewall.sh && \
  chown root:root /usr/local/bin/init-firewall.sh && \
  echo "node ALL=(root) NOPASSWD: /usr/local/bin/init-firewall.sh" > /etc/sudoers.d/node-firewall && \
  chmod 0440 /etc/sudoers.d/node-firewall
USER node
