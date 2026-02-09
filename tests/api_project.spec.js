const { test, expect } = require('@playwright/test');

// Εδώ ορίζουμε το URL του API που θα τεστάρουμε
const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API Portfolio Project - JSONPlaceholder', () => {

  test('GET - Check if posts are returned', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);
    
    // Επιβεβαίωση status code 200 (OK)
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    // Επιβεβαίωση ότι τα δεδομένα είναι σωστά
    expect(body.id).toBe(1);
    expect(body.title).toBeDefined();
    console.log('Successfully fetched post:', body.title);
  });

  test('POST - Create a new entry', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/posts`, {
      data: {
        title: 'Automation Mastery',
        body: 'Built with Playwright',
        userId: 1
      }
    });

    // Επιβεβαίωση status code 201 (Created)
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('Automation Mastery');
    console.log('Successfully created new post with ID:', body.id);
  });

});