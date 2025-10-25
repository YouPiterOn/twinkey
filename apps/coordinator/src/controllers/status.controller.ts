const StatusController = {
  getStatus: async (req: Request) => {
    return new Response('OK', { status: 200 });
  },
};

export default StatusController;
