// document.getElementById('show-login').addEventListener('click', () => {
//   document.getElementById('login-form').classList.remove('hidden');
//   document.getElementById('signup-form').classList.add('hidden');
// });

// document.getElementById('show-signup').addEventListener('click', () => {
//   document.getElementById('signup-form').classList.remove('hidden');
//   document.getElementById('login-form').classList.add('hidden');
// });

// Toggle Forms
document.getElementById('show-login').onclick = () => {
  document.getElementById('login-form').classList.remove('hidden');
  document.getElementById('signup-form').classList.add('hidden');
};
document.getElementById('show-signup').onclick = () => {
  document.getElementById('signup-form').classList.remove('hidden');
  document.getElementById('login-form').classList.add('hidden');
};

// Signup
document.getElementById('signup-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = e.target[1].value;
  const password = e.target[2].value;

  try {
    await firebase.auth().createUserWithEmailAndPassword(email, password);
    alert("Signup successful!");
  } catch (error) {
    alert(error.message);
  }
});

// Login
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = e.target[0].value;
  const password = e.target[1].value;

  try {
    await firebase.auth().signInWithEmailAndPassword(email, password);
    alert("Login successful!");
    // You can redirect user here
    // window.location.href = "/dashboard.html";
  } catch (error) {
    alert(error.message);
  }
});



const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    appId: "YOUR_APP_ID",
    // Optional:
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
  };

  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();



  const googleProvider = new firebase.auth.GoogleAuthProvider();

function googleLogin() {
  firebase.auth().signInWithPopup(googleProvider)
    .then((result) => {
      alert("Google Sign-In Successful");
    })
    .catch((error) => {
      alert(error.message);
    });
}
