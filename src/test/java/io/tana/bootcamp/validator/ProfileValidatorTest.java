package io.tana.bootcamp.validator;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class ProfileValidatorTest {

    private final User withNotifications = new User("Amina", new Settings(true));
    private final User withoutSettings = new User("Brian", null);
    private final User withoutNotifications = new User("Chebet", new Settings(null));
    private final User notificationsOff = new User("Dennis", new Settings(false));

    @Test
    void returnsTrueWhenNotificationsIsOn() {
        assertTrue(ProfileValidator.isNotified(withNotifications));
       //assertFalse(ProfileValidator.isNotified(withNotifications));
    }

    @Test
    void returnsFalseWhenThereAreNoSettings() {
        assertFalse(ProfileValidator.isNotified(withoutSettings));
    }

    @Test
    void returnsFalseWhenNotificationsIsMissing() {
        assertFalse(ProfileValidator.isNotified(withoutNotifications));
    }

    @Test
    void returnsFalseWhenNotificationsIsOff() {
        assertFalse(ProfileValidator.isNotified(notificationsOff));
    }
    //new test for notificationLabel
    //checks that notificationLabel returns "on" when notifications are enabled.
    @Test // Tells JUnit that this method is a test and should be executed.
    void notificationLabelReturnsOnWhenNotificationsAreTrue() {
        // Creates a User object named Amina with notifications set to true.
        User user = new User("Amina", new Settings(true));

        // assertEquals checks whether the expected result ("on") matches the actual result.
        // The expected value comes first, followed by the actual method call.
        assertEquals("on", ProfileValidator.notificationLabel(user));
    }

    // New test: checks that notificationLabel returns "off" when notifications are disabled.
    @Test // Marks this method as a JUnit test.
    void notificationLabelReturnsOffWhenNotificationsAreFalse() {
        // Creates a User object named Brian with notifications set to false.
        User user = new User("Brian", new Settings(false));

        // Expects the method to return "off" for a user whose notifications are false.
        assertEquals("off", ProfileValidator.notificationLabel(user));
    }

    // New test: checks that notificationLabel returns "not set" when notifications are missing.
    @Test // Marks this method as a JUnit test.
    void notificationLabelReturnsNotSetWhenNotificationsAreMissing() {
        // Creates a User object named Chebet with a Settings object,
        // but the notifications value is null (missing).
        User user = new User("Chebet", new Settings(null));
        // Expects the method to return "not set" because notifications are missing.
        assertEquals("not set", ProfileValidator.notificationLabel(user));
    }





}
