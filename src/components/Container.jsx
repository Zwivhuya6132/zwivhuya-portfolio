function Container({ as: Tag = 'div', className = '', children, ...props }) {
  return <Tag className={`wrap ${className}`} {...props}>{children}</Tag>
}

export default Container
