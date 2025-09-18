import { RotatingLines } from "react-loader-spinner";

const LoadingComp = () => {
  return (
    <div className="">
      <RotatingLines
        visible={true}
        height="80"
        width="80"
        color="gray"
        strokeWidth="5"
        animationDuration="0.75"
        ariaLabel="rotating-lines-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
};

export default LoadingComp;
