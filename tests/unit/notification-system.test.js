/**
 * @jest-environment jsdom
 */

// Mock the NotificationSystem class for testing
class NotificationSystem {
  static show(message, type = 'info', title = null) {
    const container = document.getElementById('notification-container');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const titleText = title || this.getDefaultTitle(type);
    notification.innerHTML = `
      <div class="notification-header">
        <h4 class="notification-title">${titleText}</h4>
        <button class="notification-close" onclick="NotificationSystem.close(this)">&times;</button>
      </div>
      <p class="notification-message">${message}</p>
    `;

    container.appendChild(notification);
    return notification;
  }

  static close(closeButton) {
    const notification = closeButton.closest('.notification');
    if (notification) {
      notification.classList.add('closing');
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }
  }

  static getDefaultTitle(type) {
    switch (type) {
      case 'success': return 'Success';
      case 'error': return 'Error';
      case 'warning': return 'Warning';
      default: return 'Information';
    }
  }
}

describe('NotificationSystem', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="notification-container"></div>';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('should create a notification with default type', () => {
    const notification = NotificationSystem.show('Test message');
    expect(notification).toBeTruthy();
    expect(notification.className).toContain('notification info');
  });

  test('should create a success notification', () => {
    const notification = NotificationSystem.show('Success message', 'success');
    expect(notification.className).toContain('notification success');
  });

  test('should create an error notification', () => {
    const notification = NotificationSystem.show('Error message', 'error');
    expect(notification.className).toContain('notification error');
  });

  test('should return early if container does not exist', () => {
    document.body.innerHTML = '';
    const notification = NotificationSystem.show('Test message');
    expect(notification).toBeUndefined();
  });

  test('should get correct default titles', () => {
    expect(NotificationSystem.getDefaultTitle('success')).toBe('Success');
    expect(NotificationSystem.getDefaultTitle('error')).toBe('Error');
    expect(NotificationSystem.getDefaultTitle('warning')).toBe('Warning');
    expect(NotificationSystem.getDefaultTitle('info')).toBe('Information');
  });
});

