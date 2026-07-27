type MainQuestionProps = {
  question: string;
  className?: string;
};

export default function MainQuestion({ question, className = "" }: MainQuestionProps) {
  return (
    <p className={`text-center text-lg font-medium leading-relaxed text-slate-700 sm:text-xl ${className}`}>
      {question}
    </p>
  );
}