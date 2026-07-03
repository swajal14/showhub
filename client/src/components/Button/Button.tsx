import "./Button.css";

interface ButtonProps {
  text: string;
  variant: "primary" | "secondary";
  onClick?: () => void;
}

function Button({ text, variant, onClick }: ButtonProps) {
  return (
    <button className={`btn ${variant}`} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;