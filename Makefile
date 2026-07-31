-include .env

VPS ?= $(VPS_USER)@$(VPS_HOST)
RSYNC_FLAGS = -avz --delete
RSYNC_ROOT = -avz --delete --rsync-path="sudo rsync"

build:
	bun run build

deploy-prod: build
	rsync $(RSYNC_FLAGS) build/ $(VPS):$(PROD_DIR)/
	rsync $(RSYNC_ROOT) caddy/agungaryansyah.com.caddy $(VPS):/etc/caddy/sites-enabled/
	ssh $(VPS) "sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy"

deploy-dev: build
	rsync $(RSYNC_FLAGS) build/ $(VPS):$(DEV_DIR)/
	rsync $(RSYNC_ROOT) caddy/dev.agungaryansyah.com.caddy $(VPS):/etc/caddy/sites-enabled/
	ssh $(VPS) "sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy"

caddy-reload:
	ssh $(VPS) "sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy"
