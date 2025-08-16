/**
 * Copies the text from a specified textarea element to the clipboard.
 * Displays a confirmation message to the user.
 * @param {string} elementId The ID of the textarea element to copy from.
 */
function copyToClipboard(elementId) {
    const textarea = document.getElementById(elementId);
    textarea.select(); // Select the text in the textarea
    textarea.setSelectionRange(0, 99999); // For mobile devices

    try {
        // Execute the copy command
        document.execCommand('copy');
        showMessage('Đã sao chép!');
    } catch (err) {
        console.error('Không thể sao chép văn bản: ', err);
        showMessage('Không thể sao chép. Vui lòng thử lại.');
    }
}

/**
 * Displays a temporary message box with the given text.
 * @param {string} message The message to display.
 */
function showMessage(message) {
    const messageBox = document.getElementById('messageBox');
    messageBox.textContent = message;
    messageBox.classList.add('show');

    // Hide the message after 2 seconds
    setTimeout(() => {
        messageBox.classList.remove('show');
    }, 2000);
}
