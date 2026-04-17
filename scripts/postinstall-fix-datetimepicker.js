/*
  Fix for @react-native-community/datetimepicker import resolution on some setups
  where platform-specific files inside node_modules are not resolved correctly.
*/
const fs = require("fs");
const path = require("path");

const baseDir = path.join(
  __dirname,
  "..",
  "node_modules",
  "@react-native-community",
  "datetimepicker",
  "src"
);

const filesToEnsure = [
  {
    name: "picker.js",
    content: `/**\n * Compatibility wrapper for environments where platform suffix resolution\n * (e.g. .android.js / .ios.js) is not applied inside node_modules.\n */\nimport { Platform } from 'react-native';\n\nlet picker;\n\nif (Platform.OS === 'ios') {\n  picker = require('./picker.ios').default;\n} else if (Platform.OS === 'windows') {\n  picker = require('./picker.windows').default;\n} else {\n  picker = require('./picker.android').default;\n}\n\nexport default picker;\n`,
  },
  {
    name: "datepicker.js",
    content: `/**\n * Compatibility wrapper for environments where platform suffix resolution\n * is not applied inside node_modules.\n */\nimport DatePickerAndroid from './datepicker.android';\n\nexport default DatePickerAndroid;\n`,
  },
  {
    name: "timepicker.js",
    content: `/**\n * Compatibility wrapper for environments where platform suffix resolution\n * is not applied inside node_modules.\n */\nimport TimePickerAndroid from './timepicker.android';\n\nexport default TimePickerAndroid;\n`,
  },
];

if (!fs.existsSync(baseDir)) {
  console.log("[postinstall] datetimepicker src folder not found, skipping fix.");
  process.exit(0);
}

for (const file of filesToEnsure) {
  const targetPath = path.join(baseDir, file.name);
  if (!fs.existsSync(targetPath)) {
    fs.writeFileSync(targetPath, file.content, "utf8");
    console.log(`[postinstall] created ${file.name}`);
  }
}
