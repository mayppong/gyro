export default {
  props: ['message'],
  computed: {
    timestamp: function() {
      var date = new Date();
      return date.getHours() + ":" + date.getMinutes();
    }
  },
  template: `
    <div class="message">
      <div class="message-header">
        <span class="timestamp">{{ timestamp }}</span>&nbsp;
        <identity :name="message.from"
          :squad="message.squad"></identity>
      </div>
      <div class="message-body">{{ message.message }}</div>
    </div>
  `
};