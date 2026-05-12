#!/bin/bash

# Clean up Next.js dev server and restart
echo "🧹 Cleaning up development environment..."

# Kill all node processes
killall -9 node 2>/dev/null
echo "✓ Stopped all node processes"

# Wait a moment
sleep 1

# Remove .next directory
rm -rf /Users/pragyan/Downloads/e-commerce-website/.next
echo "✓ Cleared .next directory and lock files"

# Start dev server
cd /Users/pragyan/Downloads/e-commerce-website
echo "✓ Starting development server..."
pnpm dev
