-include .env

VPS ?= $(VPS_USER)@$(VPS_HOST)
RSYNC_FLAGS = -avz --delete
CADDY_STAGE_DIR = .cache/personal-website-caddy

define install_caddy
	ssh -tt $(VPS) "sudo install -m 644 $(CADDY_STAGE_DIR)/$1 /etc/caddy/sites-enabled/$1 && sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy"
endef

build:
	bun run build

deploy-prod: build
	rsync $(RSYNC_FLAGS) build/ $(VPS):$(PROD_DIR)/
	ssh $(VPS) "mkdir -p $(CADDY_STAGE_DIR)"
	rsync -avz caddy/agungaryansyah.com.caddy $(VPS):$(CADDY_STAGE_DIR)/
	$(call install_caddy,agungaryansyah.com.caddy)

deploy-dev: build
	rsync $(RSYNC_FLAGS) build/ $(VPS):$(DEV_DIR)/
	ssh $(VPS) "mkdir -p $(CADDY_STAGE_DIR)"
	rsync -avz caddy/dev.agungaryansyah.com.caddy $(VPS):$(CADDY_STAGE_DIR)/
	$(call install_caddy,dev.agungaryansyah.com.caddy)

caddy-reload:
	ssh -tt $(VPS) "sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy"
