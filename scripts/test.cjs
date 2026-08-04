const fs = require('fs');
const { execSync } = require('child_process');

// Delete test-output.json if it exists
if (fs.existsSync('test-output.json')) {
  fs.unlinkSync('test-output.json');
}

// Run vitest with --run flag to exit after completion
try {
  execSync('pnpm exec vitest --config config/vitest.config.ts --reporter=json --outputFile=./test-output.json --run', {
    stdio: 'inherit',
    cwd: process.cwd()
  });
} catch (error) {
  // Vitest returns non-zero exit code on test failures, but that's expected
  process.exit(error.status || 1);
}
