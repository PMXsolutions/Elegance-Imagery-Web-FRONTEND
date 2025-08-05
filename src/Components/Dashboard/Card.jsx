const Card = ({ variant, extra, children, ...rest }) => {
    return (
        <div
            className={`!z-5 relative flex flex-col rounded-[20px] bg-white bg-clip-border shadow-sm ${variant === 'default'
                ? 'shadow-shadow-500 dark:shadow-none'
                : 'shadow-shadow-100 dark:shadow-none'
                } dark:!bg-navy-800 dark:text-white ${extra}`}
            {...rest}
        >
            {children}
        </div>
    );
};

export default Card;
