import axios from "axios";

export function runPostmanAxiosRequest() {
  var data = JSON.stringify({
    "title": "Hello from React",
    "body": "This is a Axios request",
    "userId": 1
  });

  var config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'https://jsonplaceholder.typicode.com/posts',
    headers: { 
      'Content-Type': 'application/json'
    },
    data: data
  };

  return axios.request(config)
    .then((response) => response.data)
    .catch((error) => ({ error: error.message }));
}
