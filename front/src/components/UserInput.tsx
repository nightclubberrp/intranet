import { Badge, FormGroup } from 'reactstrap';

interface UserInputProps {
  icon?: string;
  color: string;
  title: string;
  type?: 'text' | 'number';
  placeholder?: string;
  disabled?: boolean;
  value: string;
  setValue(v: string): void;
}

export default function UserInput({ setValue, icon, color, title, placeholder, type, value, disabled }: UserInputProps) {
  return (
    <div className="col-lg-6">
      <FormGroup>
        <Badge color={color} pill tag='label'>
          {icon && [<i key={0} className={icon} />, ' ']}
          {title}
        </Badge>
        <input type={type ?? 'text'} className='form-control' value={value ?? 0} onChange={(e) => setValue(e.target.value)}
          placeholder={title ?? placeholder} disabled={disabled} />
      </FormGroup>
    </div>
  );
};