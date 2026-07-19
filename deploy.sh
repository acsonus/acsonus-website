#!/bin/bash
# this file should be located in the home directory of user folder. Path to local disr should be appropriate 
localdir=$(pwd)
cd $localdir
git stash
git pull
npm run build
rm -rf /var/www/sites/acsonus/*
cp -r build/* /var/www/sites/acsonus/