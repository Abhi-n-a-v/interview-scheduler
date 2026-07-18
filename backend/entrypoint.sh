#!/bin/sh

set -e

echo "Waiting for PostgreSQL..."

while ! python manage.py check --database default > /dev/null 2>&1
do
    sleep 2
done

echo "Database is ready."

echo "Applying migrations..."
python manage.py migrate

echo "Starting: $@"

exec "$@"