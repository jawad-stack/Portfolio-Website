interface Props {
  title: string;
  des: string;
}

const Title = ({ title, des }: Props) => {
  return (
    <div className="flex flex-col gap-4 font-titleFont mb-14">
      <p className="text-sm uppercase font-light text-designColor tracking-wide">
        {title}
      </p>
      <h2 className="text-4xl md:text-5xl text-gray-300 font-bold capitalize">
        {des}
      </h2>
    </div>
  );
};

export default Title;
