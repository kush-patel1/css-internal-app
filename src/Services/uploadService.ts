export const uploadDocuments = (
  clientId: number,
  files: FileList | null,
  clients: any[],
  setClients: Function
) => {
  if (!files) return;

  const fileArray = Array.from(files);

  const updatedClients = clients.map((client) => {
    if (client.id === clientId) {
      return {
        ...client,
        documents: [...client.documents, ...fileArray],
      };
    }
    return client;
  });

  setClients(updatedClients);
};