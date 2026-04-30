const DividerWithText = ({ children }) => {
  return (
    <div className={"flex items-center w-[95%]"}>
      <div className="flex-1 border-t-1 border-solid border-outline-variant" />
      <span className="px-4 text-lg font-medium text-outline-variant">
        {children}
      </span>
      <div className="flex-1 border-t-1 border-solid border-outline-variant" />
    </div>
  );
};

export default DividerWithText;
