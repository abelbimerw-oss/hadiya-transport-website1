const axios = require('axios');

async function testNewsAPI() {
  try {
    console.log('Testing News API...');
    const response = await axios.get('http://localhost:5000/api/news');
    console.log('API Response:', JSON.stringify(response.data, null, 2));
    console.log(`Found ${response.data.length} news articles`);
  } catch (error) {
    console.error('Error testing API:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
  }
}

testNewsAPI();