# Releasing a new version

1. Set the new version in `package.json` (`npm version 2.1.0 --no-git-tag-version`) and in `MARKETING_VERSION` in `ios/App/App.xcodeproj/project.pbxproj`. Commit the change to `main`.
2. Tag the commit and push the tag:
   ```bash
   git tag v2.1.0
   git push origin v2.1.0
   ```
3. The **Release** workflow builds the Windows, macOS, Linux and Android downloads and attaches them to a draft release on GitHub. Try them, then publish the draft.

The **Web version** workflow publishes every commit on `main` to GitHub Pages. This needs a one-time setting: in the repository, open **Settings > Pages** and choose **GitHub Actions** as the source.

## Android signing key

Android only installs an update that is signed with the same key as the installed app. Create a key once, before the first public release, and keep a backup of the file and passwords. If you lose them, players must uninstall the game, and lose their scores, to get a newer version.

```bash
keytool -genkeypair -keystore release.keystore -alias ekonomia -keyalg RSA -keysize 4096 -validity 10000
```

Do not commit the file. In **Settings > Secrets and variables > Actions**, add these secrets:

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | The file, encoded with `base64 -w0 release.keystore` |
| `ANDROID_KEYSTORE_PASSWORD` | The password of the keystore |
| `ANDROID_KEY_ALIAS` | `ekonomia` |
| `ANDROID_KEY_PASSWORD` | The password of the key |

## Windows and macOS signing

The desktop apps have no paid signing certificate, so Windows and macOS warn players the first time they open them. Removing the warnings needs a code signing certificate for Windows and an Apple Developer membership for macOS.

## iPhone and iPad

Apple only allows installing apps through the App Store, TestFlight or Xcode, and publishing needs an Apple Developer membership. To run the app on your own device from a Mac, run `npm run ios:open`, choose your team under **Signing & Capabilities** in Xcode and press Run. Everyone else can add the web version to the Home Screen.
