const { execSync } = require('child_process');
execSync('npx tsc -p config/tsconfig.json --noEmit', { stdio: 'inherit' });