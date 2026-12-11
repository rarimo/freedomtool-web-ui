export const createDeepPath = (path: string) => {
  return path.endsWith('*') ? path : `${path}/*`
}

export const getCreatePollLinkProps = () => ({ component: 'a', href: '/create/' }) as const
