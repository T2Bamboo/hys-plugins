exports.activate = hys => {
  const dispose = hys.commands.register('status.show', () => {
    hys.notify('Hys Status', 'Plugin đang hoạt động')
  })
  return dispose
}
