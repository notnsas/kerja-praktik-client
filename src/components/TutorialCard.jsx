const TutorialCard = ({heading, content, image_url, isReversed}) => {
  const elements = [
    <img
      key="img"
      src={image_url}
      alt=""
      className="w-[600px] outline outline-outline-variant rounded-lg"
    />,
    <div key="text" className="w-[20%] text-justify text-on-tertiary justify-center">
      <h2 className="font-bold">{heading}</h2>
      <hr className="w-full border-t-2 border-dashed border-outline-variant my-2" />
      <p>{content}</p>
    </div>
  ]

  return (
    <div className="flex flex-row justify-center gap-10">
      
      {isReversed ? elements.reverse() : elements}
    </div>
  )
}

export default TutorialCard
