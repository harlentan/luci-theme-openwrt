# Harbor

A local LuCI skin for OpenWrt 25.12. Harbor uses Bootstrap's form styles and sign-in view, follows the system color scheme and renders navigation from LuCI menu identifiers. It adds no services, dashboard, telemetry or external assets.

## GitHub Actions

Push to main or run [Build Harbor APK](https://github.com/harlentan/luci-theme-openwrt/actions/workflows/build.yml) manually. Download the harbor-apk artifact and extract it. Run `sha256sum -c SHA256SUMS` in the extracted directory. The build uses the OpenWrt 25.12.6 x86/64 SDK.

To publish a release, update the package version in Makefile and push its matching v-prefixed tag. The workflow attaches the APK and SHA256SUMS to the GitHub release.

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
