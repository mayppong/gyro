const spinRate = 16 // milliseconds

export default {
  props: {
    score: {
      type: Number,
      required: true,
      default: 0
    },
    spm: {
      type: Number,
      default: 0
    }
  },
  data: function() {
    return {
      currentScore: 0,
      interval: null
    };
  },
  created: function() {
    this.currentScore = this.score;
    this.interval = setInterval(() => {
      this.currentScore += this.increment
    }, spinRate)
  },
  computed: {
    prettyScore: function() {
      return this.currentScore.toFixed(3)
    },
    prettySPM: function() {
      return this.spm.toFixed(1)
    },
    increment: function() {
      return ((this.spm / 60) * (spinRate / 1000))
    }
  },
  template: `
    <span>
      <span class="score">{{ prettyScore }}</span> &gt; <span class="spm">{{ prettySPM }}</span>
    </span>
  `
};