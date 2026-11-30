// Props and children: the caller can add a link or button under the message
function ErrorMessage({ message, children }) {
  return (
    <div className="error-message">
      <p>{message}</p>
      {children}
    </div>
  );
}

export default ErrorMessage;
