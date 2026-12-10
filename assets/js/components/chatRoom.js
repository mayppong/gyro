export default {
  props: ['channel'],
  data: function() {
    return {
      messages: [],
      input: ''
    }
  },
  created: function() {
    this.channel.on("shout", (resp) => {
      this.messages.push(resp);
    });
  },
  methods: {
    shout: function() {
      this.channel.push("shout", {message: this.input});
      this.input = "";
    }
  },
  template: `
    <div class="messages fill">
      <message v-for="message in messages"
        :message="message"></message>
    </div>
    <form class="new-message h-fill" @submit.prevent="shout">
      <input class="fill" type="text" name="message" v-model="input" />
      <button type="submit">&gt;&gt;</button>
    </form>
  `
};