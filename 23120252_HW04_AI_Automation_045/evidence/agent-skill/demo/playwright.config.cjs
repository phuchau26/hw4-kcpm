const { defineConfig, devices } = require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',workers:1,use:{trace:'off',video:'off',screenshot:'off'},projects:[{name:'chromium',use:{...devices['Desktop Chrome']}},{name:'firefox',use:{...devices['Desktop Firefox']}},{name:'webkit',use:{...devices['Desktop Safari']}}]});
