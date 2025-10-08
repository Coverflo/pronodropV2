import axios from "axios";
import { API_BASE_URL } from "../helpers/data";

const sendBetValidationEmail = async (email:string, username:string) => {
    try {
      // Send a request to your server to send the bet validation email
      await axios.post(`${API_BASE_URL}/send-bet-confirmation-mail`, {
        email,
        username,
      });
  
      // Email sent successfully
      console.log('Bet validation email sent successfully.');
    } catch (error) {
      // Handle any errors that occur during the email sending process
      console.error('Error sending bet validation email:', error);
      throw error; // You can choose to throw the error or handle it differently
    }
  };
  
  export default sendBetValidationEmail;