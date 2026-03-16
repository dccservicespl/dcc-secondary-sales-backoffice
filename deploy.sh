#!/bin/bash


ARTIFACT_DIR=/home/ubuntu/isms
WORKING_DIR=/var/www/html/isms


if [ ! -d $WORKING_DIR ]; then
    cd /var/www/html
    sudo mkdir isms
    sudo chown -R ubuntu:ubuntu $WORKING_DIR
fi

# Function to create a timestamp for backup
timestamp() {
    date +"%Y%m%d%H%M%S"
}


cd ~
cd $ARTIFACT_DIR

sudo rm $WORKING_DIR/*
sudo cp -r  $ARTIFACT_DIR/dist/isms/* $WORKING_DIR

