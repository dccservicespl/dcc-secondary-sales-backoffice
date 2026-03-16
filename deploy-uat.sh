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

if [ -d "$WORKING_DIR" ]; then
        # Create a timestamp for the backup
        timestamp=$(timestamp)

        sudo rm -rf *.bak/
        # Rename dist folder to dist-{current_date-time}.bak
        echo "Renaming existing dist folder to dist-$timestamp.bak..."
        sudo mv $WORKING_DIR "$WORKING_DIR-$timestamp.bak"
        sudo mkdir $WORKING_DIR
fi

sudo rm -rf $WORKING_DIR/*
sudo mv  $ARTIFACT_DIR/dist/isms/* $WORKING_DIR


