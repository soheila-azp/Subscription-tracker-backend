import cron from "node-cron";
import dayjs from "dayjs";
import Subscription from "../models/subscription.model.js";
import { sendReminderEmail } from "../utils/send-email.js";
import { emailTemplates } from "../utils/email-template.js";

// روزهایی که باید قبل از پایان اشتراک ایمیل بره
const REMINDERS = [7, 5, 3, 1];

export const sendReminders = async () => {
  console.log("Running reminder job...");

  try {
    const subscriptions = await Subscription.find({ status: "active" }).populate(
      "user",
      "name email"
    );

    for (const subscription of subscriptions) {
      const renewalDate = dayjs(subscription.renewalDate);

      console.log(
        `Subscription ${subscription._id}: RenewalDate = ${renewalDate.format(
          "YYYY-MM-DD"
        )}, Today = ${dayjs().format("YYYY-MM-DD")}`
      );

      if (renewalDate.isBefore(dayjs(), "day")) {
        console.log(
          `Renewal date has passed for subscription ${subscription._id}. Skipping.`
        );
        continue;
      }

      // ===== شرط اصلی ارسال ایمیل روزهای قبل =====
      for (const daysBefore of REMINDERS) {
        const reminderDate = renewalDate.subtract(daysBefore, "day");

        if (dayjs().isSame(reminderDate, "day")) {
          const typeLabel = `${daysBefore} days before reminder`;
          const template = emailTemplates.find((t) => t.label === typeLabel);

          if (!template) {
            console.error(`No email template found for type: ${typeLabel}`);
            continue;
          }

          console.log(
            `Sending reminder (${daysBefore} days before) for subscription ${subscription._id}`
          );

          try {
            await sendReminderEmail({
              to: subscription.user.email,
              type: typeLabel,
              subscription,
            });
            console.log(
              `Reminder email sent (${daysBefore} days before) for subscription ${subscription._id}`
            );
          } catch (err) {
            console.error(
              `Error sending email for subscription ${subscription._id}:`,
              err.message
            );
          }
        }
      }
    }
  } catch (err) {
    console.error("Error in reminder job:", err);
  }
};

// کرون‌جاب اصلی (هر روز ساعت ۹ شب)
cron.schedule("0 16 * * *", sendReminders);

// اجرای دستی برای تست سریع (فقط در حالت توسعه)
if (process.env.NODE_ENV === "development") {
  sendReminders();
}
  