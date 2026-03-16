#!/bin/bash

# Function to display usage information
usage() {
    echo "Usage: $0 [--prod | --uat]"
    exit 1
}

# Check if the correct number of arguments is provided
if [ "$#" -ne 1 ]; then
    usage
fi

# Parse command-line arguments
while [ "$#" -gt 0 ]; do
    case "$1" in
        --prod)
            CONFIG_FILE="nginx-prod.conf"
            ;;
        --uat)
            CONFIG_FILE="nginx-uat.conf"
            ;;
        *)
            usage
            ;;
    esac
    shift
done


# Check if Nginx is installed
if command -v nginx &> /dev/null
then
    echo "Nginx is already installed."
else
    # Install Nginx if not installed
    echo "Installing Nginx..."
    sudo apt-get update
    sudo apt-get install nginx -y
    echo "Copying $CONFIG_FILE to /etc/nginx/nginx.conf..."
    sudo cp "$CONFIG_FILE" /etc/nginx/sites-available/isms.conf

    SYMLINK_PATH="/etc/nginx/sites-enabled/isms.conf"
    if [ ! -e "$SYMLINK_PATH" ]; then
        # Create a symlink if it doesn't exist
        echo "Creating symlink in /etc/nginx/sites-enabled..."
        sudo ln -s /etc/nginx/sites-available/isms.conf "$SYMLINK_PATH"
    else
        echo "Symlink already exists. No need to create again."
    fi
    # Restart Nginx to apply changes
    echo "Restarting Nginx..."
    sudo systemctl restart nginx

    echo "Nginx setup completed successfully for $CONFIG_FILE."
fi

echo "Nginx setup completed successfully."
