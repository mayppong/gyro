export default {
  props: {
    scoreboard: {
      required: true,
      default: function() {
        return {};
      }
    }
  },
  data: function() {
    return { view: 'heroics' }
  },
  computed: {
    heroics: function() {
      return this.scoreboard.heroics
    },
    legendaries: function() {
      return this.scoreboard.legendaries
    },
    latest: function() {
      return this.scoreboard.latest
    }
  },
  template: `
    <div>
      <ul class="tabs">
        <li class="tab"
          v-if="view != 'legendaries'"
          v-on:click="view = 'legendaries'">Legends</li>
        <li class="tab selected"
          v-if="view == 'legendaries'">&gt;Legends&lt;</li>
        <li class="tab"
          v-if="view != 'heroics'"
          v-on:click="view = 'heroics'">Heroes</li>
        <li class="tab selected"
          v-if="view == 'heroics'">&gt;Heroes&lt;</li>
        <li class="tab"
          v-if="view != 'latest'"
          v-on:click="view = 'latest'">Latest</li>
        <li class="tab selected"
          v-if="view == 'latest'">&gt;Latest&lt;</li>
      </ul>

      <table class="stats">
        <thead>
          <tr>
            <th class="rank">Rank</th>
            <th>Name</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody v-if="view == 'heroics'">
          <tr v-for="(hero, index) in heroics">
            <td class="rank">{{ index }}</td>
            <td><identity :name="hero.name"></identity></td>
            <td><spinner :score="hero.score" :spm="hero.spm"></spinner></td>
          </tr>
        </tbody>

        <tbody v-if="view == 'legendaries'">
          <tr v-for="(legend, index) in legendaries">
            <td class="rank">{{ index }}</td>
            <td><identity :name="legend.name"></identity></td>
            <td><spinner :score="legend.score" :spm="legend.spm"></spinner></td>
          </tr>
        </tbody>

        <tbody v-if="view == 'latest'">
          <tr v-for="(last, index) in latest">
            <td class="rank">{{ index }}</td>
            <td><identity :name="last.name"></identity></td>
            <td><spinner :score="last.score" :spm="last.spm"></spinner></td>
          </tr>
        </tbody>
      </table>
    </div>
  `
};