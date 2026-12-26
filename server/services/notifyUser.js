import cron from "node-cron";
import { Borrow } from "../models/borrowModel.js";
import { sendEmail } from "../utils/sendEmails.js";
import { User } from "../models/userModel.js";

export const notifyUsers = () => {
  
  cron.schedule("* * * * *", async () => {
    // 5 star is a method in node cron means week month day mintes and all and schedule is like timeout function which send something after some fix time

    try {
      const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const borrowers = await Borrow.find({
        dueDate: {
          $lt: oneDayAgo, // lt is less than find user ehose due date is one day ago
        },
        returnDate: null,
        notified: false,
      });

      for (const element of borrowers) {
        
        if (element.user && element.user.email) {
          
          await sendEmail({
            email: element.user.email,
            subject: "Book Return Remider",
            message: `Hello ${element.user.name},\n\n This is remider for book return as due date for returning is over. \n Please return the book as soon as possible. \n\n Thank You \n Bookwarm Team`,
          });
          
          element.notified = true;
          await element.save();
        
        }
      }
    } catch (error) {
      console.error("Some error occur while notifying users.", 400);
    }
  });
};
