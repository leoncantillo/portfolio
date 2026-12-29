import { formatCompletionDate } from '../portfolio-data/portfolio';

const CompletionDate = ({ month, className }) => {
  return (
    <p className={className}>
      Realizado aprox. en <time dateTime={month}>{formatCompletionDate(month)}</time>
    </p>
  );
};

export default CompletionDate;
