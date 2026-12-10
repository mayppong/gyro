export default {
  props: ['name', 'squad'],
  computed: {
    identity: function(){
      let s = '';
      if (this.name){
        s += '@'+this.name;
      }
      if (this.squad){
        s += '#'+this.squad;
      }
      return s;
    }
  },
  template: `<span class="identity">{{ identity }}</span>`
};