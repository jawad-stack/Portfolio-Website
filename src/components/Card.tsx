interface Props {
  title: string;
  des: string;
  icons: Array<React.ReactNode>;
}

const Card = ({ title, des, icons }: Props) => {
  return (
    <div className="w-full px-12 h-80 py-10 rounded-lg shadow-shadowOne flex items-center bg-gradient-to-r from-bodyColor to-[#202327] group hover:bg-gradient-to-b hover:from-black hover:to-[#1e2024] transition-colors duration-100">
      <div className="h-72 overflow-y-hidden">
        <div className="flex h-full flex-col gap-10 translate-y-16 group-hover:translate-y-0 transition-transform duration-500">
          <div className="w-10 h-8 flex justify-between gap-2">
            {icons?.length > 0 ? (
              icons.map((icon: React.ReactNode, index: number) => (
                <span key={index} className="text-5xl text-designColor">
                  {icon}
                </span>
              ))
            ) : (
              <>
                <span className="w-full h-[2px] rounded-lg bg-designColor inline-flex"></span>
                <span className="w-full h-[2px] rounded-lg bg-designColor inline-flex"></span>
                <span className="w-full h-[2px] rounded-lg bg-designColor inline-flex"></span>
                <span className="w-full h-[2px] rounded-lg bg-designColor inline-flex"></span>
              </>
            )}
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="text-xl md:text-xl font-titleFont font-bold text-gray-300">
              {title}
            </h3>
            <p className="text-base">{des}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
