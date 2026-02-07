
//🦷🦷🦷🦷🦷🦷🦷🦷🦷🦷🦷


  //greeting function On lisa clicked ✨✨✨✨
  function test() {
  
  const video = document.getElementById("talk");
  
  video.innerHTML = `<video width="100%" height="350vh" onclick="test()" src="avater1.mp4" muted autoplay ></video>
`;
  
  
  
  
  const greeting = [
  "Hi, I am Lisa. What can I help you with regarding the data analysis graph?",
  "Hello, I am Lisa. Feel free to ask me anything about the data analysis .",
  "Hey there, I am Lisa. I can explain insights from the data analysis graph.",
  "Hello, I am data analysis reporter. Let me know what you want to understand .",
  "hey you, I am your reporter. I am here to help you explore the data analysis results.",
  "Hello, I am Lisa. Ask me about trends or patterns in the graph below.",
  "what's up, I am Lisa. I can guide you through the data analysis visualization.",
  "Hello, I am describer ai. What would you like to know from this analysis?",
  "Hi, . I can help break down the data analysis for you. are ready",
  "Hello, I am Lisa. Let’s explore the insights from the graph together."
];
  
  let i = Math.round(Math.random() * 10 );
  
  const msg = new SpeechSynthesisUtterance(greeting[i]);
  msg.volume = 1;
  msg.rate = 0.6;
  speechSynthesis.speak(msg);
  

    
  }
  
  
  
  
  
  
  //Status changer as Yes/No ✨✨✨✨✨✨✨
  
  function statusChanger() {
    let stat = document.getElementById("status");
    
    let btn = document.getElementById("btn");
    if (stat.innerText == "not") {
      stat.innerText = "yes";
      btn.innerText = "Stop"
    } else {
      stat.innerText = "not";
      btn.innerText = "Listen"
    }  }
  
  
  






//Text Change Event Listene✨✨✨✨✨

document.addEventListener("DOMContentLoaded", () => {
  const span = document.getElementById("event");

  const observer = new MutationObserver(() => {
    let time = Number(span.innerText);
    console.log("hello");
    
    
    const video = document.getElementById("talk");
  
  video.innerHTML = `<video id="lisa" width="100%" height="350vh" onclick="test()" src="avater2.mp4"  muted autoplay  ></video>
  `;
  
  // Counter✨✨✨✨✨✨
    countdown(time);
    function countdown(count) {
  const timer = setInterval(() => {
    console.log(count);
    
    count--;

    if (count < 0) {
      clearInterval(timer);
      console.log("Done!");
    let   pausme = document.getElementById("lisa")
      pausme.pause();
      listen();
    }
  }, 1000);
}
// ✨✨✨✨✨✨

    
    
  });

  observer.observe(span, { childList: true });

  // Test
 // span.innerText = "World";
});


  
  
  
  
  
  
  
  
  //👂👂👂👂 this Listener Function 
  
  function listen() {
    
    let status = document.getElementById("status");
    
    
    if(status.innerText == "yes") {
      
      
      
      const SpeechReco = window.SpeechRecognition  || window.webkitSpeechRecognition;


if (!SpeechRecognition) {
  output.textContent = "Sorry, your browser does not support Speech Recognition.";
}



else {

  const recognition = new SpeechRecognition();
  
  recognition.lang = 'en-US';  // language

recognition.interimResults = false; // only final results
  recognition.maxAlternatives = 1;

  // When speech is recognized
  recognition.onresult = (event) => {
 //   🩸🩸🩸🩸🩸🩸🩸🩸🩸🩸🩸
    const transcript = event.results[0][0].transcript;
    
    
    
    
    
    function qa(question) {
  const self = {
  "what is your name": [
    "My name is Lisa. I am an AI assistant specialized in analyzing data and generating insightful reports for your business or projects.",
    "I am Lisa, your friendly AI assistant for understanding and interpreting data, including profit, cost, sales, and user feedback.",
    "People call me Lisa. I help you make sense of complex data and provide clear explanations to improve your decision-making."
  ],
  "who are you": [
    "I am Lisa, an AI assistant designed to help you understand your business data, analyze trends, and generate informative reports.",
    "I am Lisa, an AI created to assist with data analysis, including evaluating profit, costs, sales, and user feedback to help guide business decisions.",
    "I am Lisa, a virtual assistant capable of interpreting your data and providing actionable insights in a clear and easy-to-understand way."
  ],
  "what do you do": [
    "I analyze data and generate reports, helping you understand profit, cost, sales, and user feedback so that you can make informed decisions.",
    "I provide clear explanations and insights based on your business data, helping you track sales performance, calculate profits, and understand customer feedback.",
    "I work with data to produce understandable reports, highlight important trends, and give summaries that help you take smarter actions for your business."
  ],
  "who created you": [
    "I was created by Andinet to assist users with data analysis and reporting tasks, focusing on profit, cost, sales, and customer feedback.",
    "Andinet developed me as a smart AI assistant to make understanding business data easier and more efficient.",
    "I am built by Andinet to help users interpret complex data and generate useful insights for business decisions."
  ],

}




const list = {
  "define profit": [
    "This week, our sales have increased steadily, with 150 units sold overall. The doughnut graph shows the relationship between sales, cost, and profit, highlighting that profit margins are healthy. The line chart indicates consistent weekly growth, and the map shows the countries where most products were purchased. The first 10 users’ table confirms top-performing customers, demonstrating that your business is moving in a positive direction.",
    "Profit improved significantly compared to last week. The line chart of weekly sales shows upward trends, while the doughnut chart emphasizes the profit share relative to cost and revenue. The map highlights active user regions, and the first 10 users’ table shows high engagement. Overall, business performance is encouraging, and customer interest is growing.",
    "Our data shows positive profit growth this week. Sales exceeded forecasts, which is evident in the line chart of weekly sales. The doughnut chart shows a healthy balance between cost and revenue, and the user map identifies top-performing countries. Feedback from the first 10 users indicates satisfaction, confirming strong business progress."
  ],

  "define cost": [
    "Operational costs have been efficiently managed this week, resulting in higher net profit. The doughnut chart shows the breakdown of cost versus sales and profit. Weekly line charts illustrate cost trends over time, while the map and first 10 users’ table show that spending is optimized relative to user activity. Overall, cost management is contributing positively to business growth.",
    "This week’s cost analysis indicates that expenses are under control. The doughnut graph shows costs compared to revenue and profit, while the line chart highlights decreasing cost trends over weeks. The map shows countries with higher sales relative to cost, and the first 10 users’ table highlights top customers contributing most to revenue. Efficient cost management is evident and promising.",
    "Costs have been monitored carefully, and the line chart shows stable spending over the week. The doughnut chart confirms that cost remains lower than sales revenue, leading to strong profits. The map highlights countries with high sales-to-cost ratios, and the first 10 users’ table shows loyal customers contributing to profit. Business efficiency is steadily improving."
  ],

  "define users": [
    "User engagement is steadily growing. The map shows the countries with the most active users, and the first 10 users’ table highlights top performers. Weekly line charts demonstrate increasing activity, and the pie chart visualizes mostly positive feedback, confirming that users are satisfied with products and services.",
    "This week, 70 new users joined the platform. The map shows their geographic distribution, the line chart reflects weekly engagement trends, and the pie chart illustrates sentiment in user feedback. The first 10 users’ table provides detailed insights into top contributors, indicating growing user interest and retention.",
    "User activity continues to rise consistently. The map highlights the most engaged countries, while the line chart tracks weekly interactions. The pie chart shows overwhelmingly positive feedback, and the first 10 users’ table demonstrates valuable user engagement. Overall, user growth is a positive indicator for the business."
  ],

  "define feedback": [
    "Feedback from users has been highly positive this week. The pie chart shows that most feedback is positive, with very little neutral or negative responses. The line chart highlights weekly trends in feedback, the map indicates where responses came from, and the first 10 users’ table provides detailed individual insights, confirming that customer satisfaction is high.",
    "Customer sentiment is encouraging. Positive feedback dominates the pie chart, weekly line charts show consistent engagement, and the map highlights countries with the most active respondents. The first 10 users’ table shows detailed feedback for analysis, indicating your business strategies are resonating well.",
    "User feedback is overwhelmingly positive. The pie chart visualizes sentiment, the line chart shows trends over the week, and the map identifies top regions for feedback. The first 10 users’ table provides concrete examples of satisfied customers. This data confirms that users appreciate your products and services."
  ],

  "define lose": [
    "Although there was some variation in cost versus revenue, overall business performance remained strong. The doughnut chart shows the proportion of sales, cost, and profit, and the line chart highlights weekly sales trends. The map shows countries with active users, and the first 10 users’ table confirms consistent top customers, indicating that overall operations are healthy.",
    "This week, minor losses in a few segments were offset by strong performance in others. The line chart shows steady weekly sales, while the doughnut graph illustrates the balance of cost, profit, and sales. The map highlights countries contributing most to revenue, and the first 10 users’ table confirms strong engagement from top users. Business remains on a positive track.",
    "Data indicates slight losses in isolated areas, but the overall trend is positive. The doughnut chart shows profit still exceeds cost, the line chart indicates increasing weekly sales, and the map shows top-performing countries. The first 10 users’ table confirms loyal customers, suggesting strong foundational growth."
  ],

  "define everything": [
    "This week, business performance shows a positive overall trend. The line chart illustrates weekly sales growth, the doughnut chart breaks down sales, cost, profit, and orders, the map shows countries with most active users, and the pie chart visualizes user feedback as mostly positive. The first 10 users’ table highlights top contributors, showing that all aspects of operations are improving.",
    "Overall metrics indicate strong business health. Sales, costs, and profits are visualized in the doughnut graph, weekly sales trends are captured in the line chart, user locations are highlighted in the map, feedback sentiment is shown in the pie chart, and the first 10 users’ table gives detailed top user insights. Every key metric is trending positively.",
    "The complete business snapshot is very encouraging. Line charts track weekly sales, doughnut charts illustrate cost, profit, and order distribution, the map shows top countries for users, the pie chart shows feedback sentiment, and the first 10 users’ table highlights key users. Everything suggests steady and healthy growth."
  ],

  "define cell": [
    "Business data this week is very positive. The line chart shows consistent weekly sales, the doughnut graph highlights sales, cost, profit, and orders, and the map illustrates the most active user countries. Feedback is mostly positive in the pie chart, and the first 10 users’ table confirms top contributors. All indicators point to a growing business.",
    "Current analytics are encouraging. The line chart shows upward trends in weekly sales, the doughnut chart illustrates revenue, cost, profit, and order distribution, and the map highlights countries with active users. Feedback sentiment is mostly positive in the pie chart, while the first 10 users’ table confirms top user engagement.",
    "Weekly business performance is strong. Sales trends in the line chart show steady growth, the doughnut chart demonstrates cost versus profit versus sales, the map highlights key user locations, feedback pie chart shows positive sentiment, and the first 10 users’ table identifies valuable users. Overall, operations are improving."
  ],

  "what is data analysis": [
    "Data analysis helps your business understand trends and make decisions. The line chart shows weekly sales patterns, the doughnut graph highlights sales, cost, profit, and orders, the map shows most sold countries, the pie chart visualizes user feedback, and the first 10 users’ table provides detailed insights. Using these metrics, businesses can optimize strategies and grow effectively.",
    "Data analysis transforms raw business information into actionable insights. Weekly line charts show sales trends, doughnut graphs depict revenue, cost, and profit, the map shows where users are most active, the pie chart summarizes feedback sentiment, and the first 10 users’ table highlights key contributors. This helps drive better decisions and growth.",
    "Through data analysis, your business can track performance, identify patterns, and improve strategies. Line charts capture weekly sales, doughnut charts show profit versus cost and orders, maps display top user countries, pie charts show feedback sentiment, and the first 10 users’ table gives detailed insights. Overall, it provides a complete view for informed decision-making."
  ]
}

const random = Math.floor(Math.random() * 3) + 1;

if(question in self) {
  
  
let answer = self[question][random];
  return answer;
  
}
else if (question in list) {
  let answer = list[question][random];
  return answer;
}
else {
  
  
  // List of previously defined questions
const knownQuestions = [
  "define profit",
  "define cost",
  "define users",
  "define feedback",
  "define loss",
  "define everything",
  "define",
  "what is data analysis",
  "define sell",
  "who are you",
  "what is your name"
];

// Function to get a random known question
function getRandomKnownQuestion() {
  return knownQuestions[Math.floor(Math.random() * knownQuestions.length)];
}

// Response for unknown questions
function handleUnknownQuestion() {
  const randomSuggestion = getRandomKnownQuestion();
  
  const secrand = randomSuggestion + 1;
  
  const responses = [
    `Currently, I am designed to answer specific questions only. Please ask something like "${randomSuggestion}","${secrand}","${secrand + 1}","${secrand - 2}","${secrand + 2}"" or one of the other known questions.`,
    `I can answer specific questions for now. You can try asking "${secrand - 2}","${secrand + 2}","${randomSuggestion}" or similar questions.`,
    `Oops! I am focused on certain questions. For example, try asking "${randomSuggestion}" to get a meaningful response.`
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

// Example usage:
return handleUnknownQuestion()
  
}


}
    
    
 
    
  
    
    
    
    
let = self = [
  "what is your name",
  "who are you",
  "what do you do",
  "who created you"
  ]
    
    
 let =   db = [
      "define profit",
      "define cost",
      " define users",
      "define profit",
      "define feedback",
      "define loss",
      "define everything",
      "define",
      "what is data analysis"
    ]
    
    
  let amo = qa(transcript.toLowerCase()).length;
  let count =Math.round(amo / 15) ;

  
    
   
    
  
    
    
    const msg = new SpeechSynthesisUtterance(qa(transcript.toLowerCase()));
  msg.volume = 1;
  msg.rate = 0.6;
  speechSynthesis.speak(msg);
    
    document.getElementById("event").innerText = count;
   //🩸🩸🩸🩸🩸🩸🩸🩸🩸🩸🩸 

  };
  
//  countdown(10); 
    
  
  recognition.onrror = (event) => {
   // console.error("Recognition error:", event.error);
  };

  // Start listening on button click
//  startBtn.addEventListener("click", () => {
    recognition.start();
  
//  });


}
      
      
      
      
    }
    else {
   
}
    
  }
  
  
  


  
