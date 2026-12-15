include $(TOPDIR)/rules.mk

PKG_NAME:=luci-theme-harbor
PKG_VERSION:=1.0.0
PKG_RELEASE:=1
PKG_LICENSE:=Apache-2.0
PKGARCH:=all

include $(INCLUDE_DIR)/package.mk

define Package/luci-theme-harbor
  SECTION:=luci
  CATEGORY:=LuCI
  SUBMENU:=4. Themes
  TITLE:=Harbor
  DEPENDS:=+luci-theme-bootstrap
endef

define Build/Compile
endef

define Package/luci-theme-harbor/install
	$(INSTALL_DIR) $(1)/www/luci-static/harbor $(1)/www/luci-static/resources
	$(INSTALL_DATA) ./static/harbor.css $(1)/www/luci-static/harbor/
	$(INSTALL_DATA) ./static/menu-harbor.js $(1)/www/luci-static/resources/
	$(INSTALL_DIR) $(1)/usr/share/ucode/luci/template/themes/harbor
	$(INSTALL_DATA) ./templates/*.ut $(1)/usr/share/ucode/luci/template/themes/harbor/
	$(INSTALL_DIR) $(1)/etc/uci-defaults
	$(INSTALL_BIN) ./30-harbor $(1)/etc/uci-defaults/
endef

define Package/luci-theme-harbor/prerm
#!/bin/sh
[ -n "$$IPKG_INSTROOT" ] && exit 0
[ "$$1" = upgrade ] && exit 0
if [ "$$(uci -q get luci.main.mediaurlbase)" = /luci-static/harbor ]; then
	uci set luci.main.mediaurlbase=/luci-static/bootstrap
fi
uci -q delete luci.themes.Harbor
uci commit luci
endef

$(eval $(call BuildPackage,luci-theme-harbor))
