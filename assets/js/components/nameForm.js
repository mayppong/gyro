export default {
  data: function() {
    return { name: '' };
  },
  methods: {
    updateName: function() {
      this.$emit('update-name', this.name);
    }
  },
  template: `
    <form class="name-picker h-fill" @submit.prevent="updateName">
      <input type="text" class="fill" v-model="name" maxlength="3" placeholder="___" />
      <button type="submit">&gt;&gt;</button>
    </form>
  `
};