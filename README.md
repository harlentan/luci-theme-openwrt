# Harbor

A local LuCI skin for OpenWrt 25.12. Harbor uses Bootstrap's form styles and sign-in view, follows the system color scheme and renders navigation from LuCI menu identifiers. It adds no services, dashboard, telemetry or external assets.

## Build and install

Copy this checkout to `package/luci-theme-harbor` inside an OpenWrt 25.12 SDK with the LuCI feed installed. From the SDK root run

```sh
make defconfig
make package/luci-theme-harbor/compile V=s
find bin/packages -name 'luci-theme-harbor*.apk'
```

Install the APK with the SDK signing key trusted and luci-theme-bootstrap available. Select **System → System → Language and Style → Design → Harbor**. To restore Bootstrap from SSH run

```sh
uci set luci.main.mediaurlbase=/luci-static/bootstrap
uci commit luci
```

The header adapts the [OpenWrt Bootstrap template](https://github.com/openwrt/luci/blob/openwrt-25.12/themes/luci-theme-bootstrap/ucode/template/themes/bootstrap/header.ut) under Apache-2.0.
