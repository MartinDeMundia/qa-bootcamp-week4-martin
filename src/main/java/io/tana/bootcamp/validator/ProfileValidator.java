package io.tana.bootcamp.validator;

/**
 * The same profile validator you wrote in TypeScript in Week 2
 * and in Python in Week 3.
 */
public class ProfileValidator {

    /**
     * Returns the user's notifications setting.
     * Returns false when the settings or the notifications value is
     * missing, without causing an error.
     */
    public static boolean isNotified(User user) {
        if (user == null
                || user.getSettings() == null
                || user.getSettings().getNotifications() == null) {
            return false;
        }

        // if (user == null || user.getSettings() == null) {
        //     return false;
        // }

        // if (user.getSettings().getNotifications() == null) {
        //     return true;
        // }

        return user.getSettings().getNotifications();
    }
     //added   
    public static String notificationLabel(User user) {
        // public: makes the method accessible from other classes.
        // static: allows us to call it using ProfileValidator without creating an object.
        // String: specifies that the method returns text.
        // notificationLabel: the name of the method.
        // User user: accepts a User object as input.

        if (user == null
                || user.getSettings() == null
                || user.getSettings().getNotifications() == null) {
            // Checks whether the user, settings or notifications value is missing.
            // || means OR, so if any condition is true, the whole condition is true.
            // Java uses short-circuit evaluation, so it stops at the first true condition.
            // This prevents a NullPointerException when accessing missing values.

            return "not set"; // Returns "not set" if any required value is missing.
        }

        if (user.getSettings().getNotifications()) {
            // Gets the user's notification setting and checks whether it is true.

            return "on"; // Returns "on" when notifications are enabled.
        }

        return "off"; // Returns "off" when notifications are false.
    }



}
