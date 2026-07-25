function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="theme-heading mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="theme-muted mt-5 text-pretty text-base leading-8 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
