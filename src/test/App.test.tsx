
  it('displays the subtitle', () => {
    render(<App />)
    expect(screen.getByText('Full-Stack Developer')).toBeInTheDocument()
  })

  it('has navigation links', () => {
    render(<App />)
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Skills')).toBeInTheDocument()
    expect(screen.getByText('Projects')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('has call-to-action buttons', () => {
    render(<App />)
    expect(screen.getByText('View My Work')).toBeInTheDocument()
    expect(screen.getByText('Get In Touch')).toBeInTheDocument()
  })
})
