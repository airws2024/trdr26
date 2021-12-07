<template>
	<div class="menu">
		<div class="menu-profile">
			<nuxt-link to="/profile/" class="menu-profile-link" v-on:click="expand()">
				<div class="menu-profile-cover with-shadow"></div>
				<div class="menu-profile-image">
					<img v-if="user && user.avatar" :src="user.avatar" alt="" />
					<span v-if="user && !user.avatar" class="bd-placeholder-img bg-silver rounded-circle d-flex align-items-center justify-content-center fs-14px">{{user.first_name && typeof user.first_name === 'string' ? user.first_name[0] : ''}}</span>
				</div>
				<div class="menu-profile-info">
					<div class="d-flex align-items-center">
						<div class="flex-grow-1">{{fullName}}</div>
						<!--<div class="menu-caret ms-auto"></div>-->
					</div>
					<small v-if="user && user.type && user.type.indexOf('admin') >= 0">{{$t('MENU_ADMIN')}}</small>
					<div v-if="user && user.type && user.type.indexOf('manager') >= 0 && user.type.indexOf('admin') >= 0" class="mt-1"></div>
					<small v-if="user && user.type && user.type.indexOf('manager') >= 0">{{$t('MENU_MANAGER')}}</small>
				</div>
			</nuxt-link>
		</div>
		<!--<div id="appSidebarProfileMenu" class="collapse"  v-bind:class="{ 'd-block': this.stat == 'expand' && !this.appOptions.pageSidebarMinified, 'd-none': this.stat == 'collapse' }">
			<div class="menu-item pt-5px">
				<a href="javascript:;" class="menu-link">
					<div class="menu-icon"><i class="fa fa-cog"></i></div>
					<div class="menu-text">Settings</div>
				</a>
			</div>
			<div class="menu-item">
				<a href="javascript:;" class="menu-link">
					<div class="menu-icon"><i class="fa fa-pencil-alt"></i></div>
					<div class="menu-text"> Send Feedback</div>
				</a>
			</div>
			<div class="menu-item pb-5px">
				<a href="javascript:;" class="menu-link">
					<div class="menu-icon"><i class="fa fa-question-circle"></i></div>
					<div class="menu-text"> Helps</div>
				</a>
			</div>
			<div class="menu-divider m-0"></div>
		</div>-->
	</div>
</template>

<script>
//import AppOptions from '../../config/options'
import {mapGetters} from 'vuex';

export default {
	name: 'SidebarNavProfile',
	data() {
		return {
			stat: '',
			//appOptions: AppOptions
		}
	},
	computed: {
		...mapGetters({
			appOptions: 'options/appOptions',
			user: 'user/user',
		}),
		fullName() {
			let name = [], user = this.user;
			if (user) {
				if (user.first_name) name.push(user.first_name);
				if (user.name) name.push(user.name);
				if (user.last_name) name.push(user.last_name);
			}
			if (name.length) {
				name = name.join(' ');
				if (name.length > 64) name.slice(0, 63) + '...';
			} else {
				name = '';
			}
			return name;
		}
	},
	methods: {
		expand: function() {
			this.stat = (this.stat == 'expand') ? 'collapse' : 'expand'
		}
  }
}
</script>
