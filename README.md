# Trying out FaceOnLive for Employee Attendance Face Check on React Native TypeScript

Record staff clock-in and clock-out with face recognition, with liveness to stop buddy punching.

A React Native (TypeScript) starter for employee attendance face check, built around the FaceOnLive SDK.

## Prerequisites

- Node.js LTS
- React Native CLI or Expo tooling
- An Android or iOS test device
- The FaceOnLive React Native module

## Use case notes

Attendance flows run many times a day, so the capture has to be short and the retry message clear. A staff member who is not recognised should be able to try again without help.

## Files

```
staff-attendance-react-native/
├── README.md
├── .gitignore
├── App.tsx
├── src/verifyApi.ts
└── package.json
```

## Why this starter

- Time and attendance terminals and mobile check-in
- Liveness check against photo or video spoofing
- Works offline on site devices
- Built on the [FaceOnLive SDK](https://github.com/FaceOnLive/Face-Recognition-SDK-ReactNative), written in TypeScript
- Includes starter TypeScript source files for the app

## Setup

1. Download the SDK files from [Face-Recognition-SDK-ReactNative releases](https://github.com/FaceOnLive/Face-Recognition-SDK-ReactNative/releases).
2. Request a license key from [FaceOnLive](https://solutions.faceonlive.si) and keep it out of source control.
3. Add the SDK following the integration guide in [Face-Recognition-SDK-ReactNative](https://github.com/FaceOnLive/Face-Recognition-SDK-ReactNative).
4. Open the project in VS Code and run it on a test device.

Tip: Test on a real device or a development build, since camera access is unreliable in some simulators.

## Handling data safely

- Never commit license keys, secrets or customer images.
- Test liveness and matching with consented test data only.

## Related SDKs

- [Face Recognition SDK](https://solutions.faceonlive.si)
- [Face Liveness Detection SDK](https://solutions.faceonlive.si)
- [ID Card and Passport Recognition SDK](https://solutions.faceonlive.si)

## Contributing

Corrections and small fixes are welcome. For SDK licensing questions, use the contact details in the organization profile.
