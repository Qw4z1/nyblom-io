module.exports = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/naas',
        destination: '/',
        permanent: true,
      },
      {
        source: '/books',
        destination: '/',
        permanent: true,
      },
      {
        source: '/nyblom-as-a-service',
        destination: '/',
        permanent: true,
      },
      {
        source: '/cto-coaching/clarity-call',
        destination: '/clarity-call',
        permanent: true,
      },
      {
        source: '/cto-coaching',
        destination: '/founder-coaching',
        permanent: true,
      },
      {
        source: '/cto-coaching/workshops',
        destination: '/founder-coaching',
        permanent: true,
      },
      {
        source: '/workshops',
        destination: '/founder-coaching',
        permanent: true,
      },
      {
        source: '/nyblom-as-a-service/workshop',
        destination: '/founder-coaching',
        permanent: true,
      },
      {
        source: '/coffee',
        destination: 'https://cal.com/nyblomio/30min',
        permanent: true,
      },
      {
        source: '/45',
        destination: 'https://cal.com/nyblomio/45',
        permanent: true,
      },
    ]
  },
};