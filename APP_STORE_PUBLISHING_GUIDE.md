# EduConnect - App Store Publishing Guide

## Current Status
Your app is now configured for App Store submission. Here's what has been set up:

### ✅ Completed Configuration
- **Bundle ID**: `com.educonnect.app`
- **App Name**: EduConnect
- **Version**: 1.0.0
- **Build Number**: 1
- **iOS Permissions**: Camera, Microphone, Photo Library (with usage descriptions)
- **Android Configuration**: Package name and permissions set

---

## Next Steps for App Store Submission

### 1. Create EAS Account & Project
```bash
# Install EAS CLI globally (if not already installed)
npm install -g eas-cli

# Login to your Expo account
eas login

# Initialize EAS in your project
eas build:configure
```

This will update the `projectId` in app.json automatically.

### 2. Prepare App Icons and Splash Screen

**Required Assets:**
- **App Icon** (`./assets/icon.png`): 1024x1024px PNG with no transparency
- **Splash Screen** (`./assets/splash.png`): 1284x2778px PNG

**Tips:**
- Use a design tool like Figma, Canva, or Adobe Illustrator
- Keep the icon simple and recognizable at small sizes
- Ensure splash screen has important content in the center (safe area)
- Background color is set to white (#ffffff) - change in app.json if needed

### 3. Apple Developer Account Setup

**Before building:**
1. Enroll in Apple Developer Program ($99/year)
   - Visit: https://developer.apple.com/programs/
2. Create App ID in Apple Developer Portal
   - Use bundle ID: `com.educonnect.app`
3. Create App Store Connect record
   - Visit: https://appstoreconnect.apple.com
   - Click "My Apps" → "+" → "New App"
   - Platform: iOS
   - Name: EduConnect
   - Primary Language: English
   - Bundle ID: Select `com.educonnect.app`
   - SKU: educonnect-ios-001

### 4. Build for iOS

**Create production build:**
```bash
# Build for iOS App Store
eas build --platform ios --profile production
```

**Create development build (for testing):**
```bash
# Build for iOS simulator/device testing
eas build --platform ios --profile development
```

This will:
- Upload your code to Expo servers
- Build the app in the cloud
- Provide a download link for the .ipa file

### 5. App Store Connect Setup

**Required Information:**
- App Name: EduConnect
- Subtitle: Connect teachers and students for virtual learning
- Primary Category: Education
- Secondary Category: Productivity (optional)
- Content Rights: Own or have license to use all content
- Age Rating: 4+ (Educational content)

**App Description Template:**
```
EduConnect is a comprehensive educational platform that connects teachers and students in a seamless virtual learning environment.

KEY FEATURES:
• Live Video Classes - Join interactive video sessions with built-in screen sharing
• Course Management - Teachers can create and manage courses with ease
• Meeting Scheduler - Schedule and track upcoming classes
• Recording Library - Access recorded sessions anytime
• Student Enrollment - Simple course joining with unique codes
• Admin Dashboard - Track platform usage and manage payments
• Secure Payment Tracking - Built-in payment management for course fees

Perfect for:
- Independent tutors and educators
- Small educational institutions
- Online course creators
- Private coaching businesses

Download EduConnect today and transform your teaching experience!
```

**Screenshots Required:**
- 6.7" Display (iPhone 15 Pro Max): 1290x2796px
- 5.5" Display (iPhone 8 Plus): 1242x2208px
- iPad Pro (12.9"): 2048x2732px (if supporting iPad)

**Minimum:** 2 screenshots per device size
**Recommended:** 5-10 screenshots showing key features

### 6. TestFlight Beta Testing (Recommended)

Before submitting to App Store:
```bash
# Upload build to TestFlight
# (This happens automatically after EAS build completes)
```

1. Go to App Store Connect → TestFlight
2. Add internal testers (up to 100)
3. Distribute build to testers
4. Collect feedback and fix issues
5. Submit final build to App Store

### 7. App Store Submission

**In App Store Connect:**
1. Select your build from TestFlight
2. Fill out App Information:
   - Privacy Policy URL (required)
   - Support URL (required)
   - Marketing URL (optional)
3. Configure pricing (Free or Paid)
4. Add App Privacy details (data collection disclosure)
5. Submit for Review

**Privacy Disclosure Items:**
- Camera usage (for video calls)
- Microphone usage (for audio in calls)
- Photos/Media (for profile pictures)
- User account information (name, email)
- Course enrollment data

### 8. App Review Guidelines Compliance

Make sure your app complies with:
- Uses Camera/Microphone only for stated purposes
- Has proper error handling
- Doesn't crash during review
- All features are functional
- Privacy policy is accessible
- No placeholder content

**Typical Review Time:** 24-48 hours

---

## EAS Configuration (eas.json)

The build process will create an `eas.json` file. Here's a recommended configuration:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": {
        "simulator": true
      }
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": false
      }
    },
    "production": {
      "distribution": "store",
      "ios": {
        "simulator": false
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-email@example.com",
        "ascAppId": "your-app-store-connect-id",
        "appleTeamId": "your-team-id"
      }
    }
  }
}
```

---

## Cost Breakdown

**Required:**
- Apple Developer Program: $99/year
- Expo EAS Build: Free tier (limited builds) or $29+/month

**Optional:**
- Design tools for icons/screenshots: $0-50
- Privacy policy generator: $0-20
- Marketing materials: Variable

---

## Troubleshooting Common Issues

### Build Fails
- Check that all dependencies are compatible with iOS
- Ensure no syntax errors in code
- Verify app.json configuration is valid

### App Rejected
- Read rejection reason carefully
- Common issues: missing privacy policy, crashes, incomplete features
- Fix issues and resubmit (no additional fee)

### Video/Camera Not Working
- Ensure usage descriptions in app.json are clear
- Test on physical device (simulators have limitations)
- Verify permissions are requested at runtime

---

## Important Notes

⚠️ **Bundle ID Cannot Be Changed** after first submission
⚠️ **Test Thoroughly** before submission - rejections delay launch
⚠️ **Privacy Policy Required** - must be accessible URL
⚠️ **Guideline 4.3** - Make sure app provides unique value

---

## Quick Start Commands

```bash
# 1. Login to EAS
eas login

# 2. Configure project
eas build:configure

# 3. Build for iOS
eas build --platform ios --profile production

# 4. Submit to App Store (after build completes)
eas submit --platform ios

# 5. Check build status
eas build:list
```

---

## Resources

- **EAS Documentation**: https://docs.expo.dev/build/introduction/
- **App Store Connect**: https://appstoreconnect.apple.com
- **App Store Guidelines**: https://developer.apple.com/app-store/review/guidelines/
- **Human Interface Guidelines**: https://developer.apple.com/design/human-interface-guidelines/
- **TestFlight**: https://developer.apple.com/testflight/

---

## Questions?

If you encounter issues during the submission process:
1. Check EAS build logs for errors
2. Review App Store Connect rejection reasons
3. Test on physical iOS device
4. Ensure all required assets are present

Good luck with your App Store submission! 🚀
