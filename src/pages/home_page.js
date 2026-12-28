// Copyright (c) 2023 - Present, Bry Onyoni
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT. IN NO EVENT
// SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR
// OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
// IN THE SOFTWARE.
import React, { Component } from 'react';
// import Letter from './../assets/letter.png'; 
import EndImg from './../assets/end_token_icon.png';
import SpendImg from './../assets/spend_token_icon.png';

import SwipeableBottomSheet from './../externals/SwipeableBottomSheet';
import { Sheet } from 'react-modal-sheet';
import './../main.css'

import Dialog from "@mui/material/Dialog";
import ViewGroups from './../components/view_groups'
import SwipeableViews from 'react-swipeable-views';
import TextInput from './../components/text_input';

import Tags from './../components/tags';
import PostDetailSection from '../sections/detail_section';
import PostListSection from './../sections/list_section';
import FilterSection from './filter_section';
import PostPreview from './post_preview_page';
import NsfwPage from './nsfw_warning_page';
import HomepageSidebar from './homepage_sidebar'
import HomepageSearchbar from './homepage_searchbar'

import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { SwipeableList, SwipeableListItem } from '@sandstreamdev/react-swipeable-list';
import '@sandstreamdev/react-swipeable-list/dist/styles.css';

import { ViewPager, Frame, Track, View } from 'react-view-pager'
import { motion, AnimatePresence } from "framer-motion";
import { Drawer } from 'vaul';
import MySwipeableViews from './../components/my_swipeable_views';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

var bigInt = require("big-integer");
var primary_following = ['E25:1002']


/* numberWithCommas */
function number_with_commas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function getOS() {
    // return 'iOS'
    if(iOS()) return 'iOS'
    const userAgent = window.navigator.userAgent,
        platform = window.navigator?.userAgentData?.platform || window.navigator.platform,
        macosPlatforms = ['macOS', 'Macintosh', 'MacIntel', 'MacPPC', 'Mac68K'],
        windowsPlatforms = ['Win32', 'Win64', 'Windows', 'WinCE'],
        iosPlatforms = ['iPhone', 'iPad', 'iPod'];
    let os = null;

    if (macosPlatforms.indexOf(platform) !== -1) {
        os = 'Mac OS';
    } else if (iosPlatforms.indexOf(platform) !== -1) {
        os = 'iOS';
    } else if (windowsPlatforms.indexOf(platform) !== -1) {
        os = 'Windows';
    } else if (/Android/.test(userAgent)) {
        os = 'Android';
    } else if (/Linux/.test(platform)) {
        os = 'Linux';
    }

    return os;
}

function iOS() {
  return [
    'iPad Simulator',
    'iPhone Simulator',
    'iPod Simulator',
    'iPad',
    'iPhone',
    'iPod'
  ].includes(navigator.platform)
  // iPad on iOS 13 detection
  || (navigator.userAgent.includes("Mac") && "ontouchend" in document)
}


class home_page extends Component {
    
    state = {
        page: '?',
        work_page_tags_object:this.get_main_page_tag_object('?'), 
        explore_page_tags_object:this.get_main_page_tag_object('e'), 
        wallet_page_tags_object:this.get_main_page_tag_object('w'),
        map_page_tags_object:this.get_main_page_tag_object('m'),
        // get_selected_chart_item_tags_object:this.get_selected_chart_item_tags_object(),
        // get_selected_contract_chart_item_tags_object:this.get_selected_contract_chart_item_tags_object(),
        
        view_post_bottomsheet: false, filter_section_bottomsheet:false, post_preview_bottomsheet:false, post_nsfw_bottomsheet: false,

        viewed_posts:[],viewed_channels:[],viewed_jobs:[], viewed_contracts:[], viewed_subscriptions:[], viewed_proposals:[],viewed_stores:[], viewed_bags:[], viewed_contractors:[], viewed_audios:[], viewed_videos:[], viewed_nitros:[], viewed_polls:[], viewed_tokens:[], viewed_objects:[], viewed_certificates:[], viewed_crossexchanges:[],
        
        confirmation_dialog_box: false, contact_to_add:0, 
        
        pinned_bags:[], pinned_channels:[], pinned_item:[], pinned_post:[], pinned_subscriptions:[], pinned_proposal:[], pinned_contractor:[], pinned_contract:[], pinned_job:[], pinned_audios:[], pinned_videos:[], pinned_nitros:[], pinned_bills:[], pinned_polls:[], all_pinns:[], pinned_tokens:[],pinned_certificates:[], pinned_crossexchanges:[],
        
        page_scroll_data:{}, page_search_data:{}, tags_search_data:{}, detail_page:'?', detail_selected_tag:'e', tabs:[],

        details_container_width:0, typed_tag:{}, search_visible:true, posts_container_width:0, 
        search_results:{}, searched_texts:{}, similar_posts:{}, 

        current_load_time:{}, viewed_items_data:{'':{}}, auto_stack:[],

        dragProgress: 0, isDragging: false, view_map:false,
        is_showing_search_bar: false, should_push_objects_in_list_down:false,
    };

    constructor(props) {
        super(props);
        this.work_list_section = React.createRef();
        this.explore_list_section = React.createRef();
        this.wallet_list_section = React.createRef();

        this.filter_section_page = React.createRef();
        this.post_preview_page = React.createRef();
        this.post_nsfw_page = React.createRef();

        this.details_container = React.createRef()
        this.posts_container = React.createRef()
        this.detail_section = React.createRef();

        this.rowRef = React.createRef();
        this.pointerId = null;
        this.edgeZone = 72;
        this.commitThreshold = 0.5;

        this.navbar_change_time = Date.now()
        this.page_keys = ['?', 'e', 'w'];
        this.page_keys2 = ['m', '?', 'e', 'w']
        this.swiper = null;
    }


    set_cookies(){
        if(this.props.app_state.storage_permissions == this.props.app_state.loc['1428']/* 'enabled' */){
            this.props.update_data_in_db(JSON.stringify(this.get_persistent_data()), 'viewed');
        }else{
            this.props.update_data_in_db('', 'viewed');
        }
    }

    componentDidMount() {
        this.set_cupcake_data()
        var w = this.details_container.current?.offsetWidth
        var w2 = this.posts_container.current?.offsetWidth
        if(w2 == null) w2 = 0
        if(w == null) w = 0
        this.setState({details_container_width: w, posts_container_width: w2})
    }

    componentWillUnmount(){
    }

    set_cupcake_data = async () => {
        var cupcake_state = await this.props.load_data_from_indexdb('viewed');
        if(cupcake_state != null && cupcake_state != ""){
            cupcake_state = JSON.parse(cupcake_state)
        }
        if(cupcake_state != null && cupcake_state != ""){
            if(cupcake_state.viewed_posts != null){
                this.setState({viewed_posts:cupcake_state.viewed_posts})
            }
            if(cupcake_state.viewed_channels != null){
                this.setState({viewed_channels:cupcake_state.viewed_channels})
            }
            if(cupcake_state.viewed_jobs != null){
                this.setState({viewed_jobs:cupcake_state.viewed_jobs})
            }
            if(cupcake_state.viewed_contracts != null){
                this.setState({viewed_contracts:cupcake_state.viewed_contracts})
            }
            if(cupcake_state.viewed_subscriptions != null){
                this.setState({viewed_subscriptions:cupcake_state.viewed_subscriptions})
            }
            if(cupcake_state.viewed_proposals != null){
                this.setState({viewed_proposals:cupcake_state.viewed_proposals})
            }
            if(cupcake_state.viewed_stores != null){
                this.setState({viewed_stores:cupcake_state.viewed_stores})
            }
            if(cupcake_state.viewed_bags != null){
                this.setState({viewed_bags:cupcake_state.viewed_bags})
            }
            if(cupcake_state.viewed_contractors != null){
                this.setState({viewed_contractors:cupcake_state.viewed_contractors})
            }
            if(cupcake_state.viewed_nitros != null){
                this.setState({viewed_nitros:cupcake_state.viewed_nitros})
            }
            if(cupcake_state.viewed_videos != null){
                this.setState({viewed_videos:cupcake_state.viewed_videos})
            }
            if(cupcake_state.viewed_objects != null){
                this.setState({viewed_objects:cupcake_state.viewed_objects})
            }
            if(cupcake_state.viewed_tokens != null){
                this.setState({viewed_tokens:cupcake_state.viewed_tokens})
            }


            if(cupcake_state.pinned_bags != null){
                this.setState({pinned_bags: cupcake_state.pinned_bags})
            }
            if(cupcake_state.pinned_channels != null){
                this.setState({pinned_channels: cupcake_state.pinned_channels})
            }
            if(cupcake_state.pinned_item != null){
                this.setState({pinned_item: cupcake_state.pinned_item})
            }
            if(cupcake_state.pinned_post != null){
                this.setState({pinned_post: cupcake_state.pinned_post})
            }
            if(cupcake_state.pinned_subscriptions != null){
                this.setState({pinned_subscriptions: cupcake_state.pinned_subscriptions})
            }
            if(cupcake_state.pinned_proposal != null){
                this.setState({pinned_proposal: cupcake_state.pinned_proposal})
            }
            if(cupcake_state.pinned_contractor != null){
                this.setState({pinned_contractor: cupcake_state.pinned_contractor})
            } 
            if(cupcake_state.pinned_contract != null){
                this.setState({pinned_contract: cupcake_state.pinned_contract})
            }
            if(cupcake_state.pinned_job != null){
                this.setState({pinned_job: cupcake_state.pinned_job})
            }
            if(cupcake_state.tabs != null){
                this.setState({tabs: cupcake_state.tabs})
            }
            if(cupcake_state.viewed_audios != null){
                this.setState({viewed_audios: cupcake_state.viewed_audios})
            }
            if(cupcake_state.pinned_audios != null){
                this.setState({pinned_audios: cupcake_state.pinned_audios})
            }
            if(cupcake_state.all_pinns != null){
                this.setState({all_pinns: cupcake_state.all_pinns})
            }
            if(cupcake_state.current_load_time != null){
                this.setState({current_load_time: cupcake_state.current_load_time})
            }

            if(cupcake_state.auto_stack != null){
                this.setState({auto_stack: cupcake_state.auto_stack})
            }

            if(cupcake_state.preserved_state != null){
                this.set_preserved_state_data(cupcake_state.preserved_state)
            }
        }
    }

    get_persistent_data(){
        return{
            viewed_posts:this.state.viewed_posts,
            viewed_channels:this.state.viewed_channels,
            viewed_jobs:this.state.viewed_jobs, 
            viewed_contracts:this.state.viewed_contracts, 
            viewed_subscriptions:this.state.viewed_subscriptions, 
            viewed_proposals:this.state.viewed_proposals,
            viewed_stores:this.state.viewed_stores, 
            viewed_bags:this.state.viewed_bags, 
            viewed_contractors:this.state.viewed_contractors,
            viewed_audios:this.state.viewed_audios,
            viewed_nitros:this.state.viewed_nitros,
            viewed_videos:this.state.viewed_videos,
            viewed_objects:this.state.viewed_objects,
            viewed_tokens:this.state.viewed_tokens,

            pinned_bags: this.state.pinned_bags,
            pinned_channels: this.state.pinned_channels,
            pinned_item: this.state.pinned_item,
            pinned_post: this.state.pinned_post,
            pinned_subscriptions: this.state.pinned_subscriptions,
            pinned_proposal: this.state.pinned_proposal,
            pinned_contractor: this.state.pinned_contractor,
            pinned_contract: this.state.pinned_contract,
            pinned_job: this.state.pinned_job,
            pinned_audios:this.state.pinned_audios,
            all_pinns:this.state.all_pinns,
            // tabs: this.state.tabs
            current_load_time:this.state.current_load_time,
            preserved_state: this.get_preserved_state(),
            auto_stack: this.state.auto_stack,
        }
    }

    get_preserved_state(){
        if(this.props.app_state.preserve_state == this.props.app_state.loc['1593mm']/* never-preserve */){
            return {}
        }
        else if(this.props.app_state.preserve_state == this.props.app_state.loc['1593ml']/* 'entire-state' */ || this.props.app_state.preserve_state == this.props.app_state.loc['1593mk']/* 'only-necessary' */){
            const cached_state_obj = structuredClone(this.state)
            delete cached_state_obj.page
            delete cached_state_obj.work_page_tags_object
            delete cached_state_obj.explore_page_tags_object
            delete cached_state_obj.wallet_page_tags_object

            delete cached_state_obj.selected_ether_item
            delete cached_state_obj.selected_end_item 
            delete cached_state_obj.selected_spend_item 
            delete cached_state_obj.selected_e5_item
            delete cached_state_obj.selected_job_post_item
            delete cached_state_obj.selected_contract_item
            delete cached_state_obj.selected_subscription_item
            delete cached_state_obj.selected_post_item 
            delete cached_state_obj.selected_channel_item
            delete cached_state_obj.selected_proposal_item
            delete cached_state_obj.selected_mail_item
            delete cached_state_obj.selected_storefront_item
            delete cached_state_obj.selected_bag_item 
            delete cached_state_obj.selected_contractor_item
            delete cached_state_obj.selected_coin_item 
            delete cached_state_obj.selected_audio_item 
            delete cached_state_obj.selected_video_item 
            delete cached_state_obj.selected_nitro_item
            delete cached_state_obj.selected_bill_item
            delete cached_state_obj.selected_poll_item
            delete cached_state_obj.selected_direct_message_item
            delete cached_state_obj.detail_page
            delete cached_state_obj.detail_selected_tag
            delete cached_state_obj.tabs;
            delete cached_state_obj.viewed_items_data

            cached_state_obj.view_post_bottomsheet = false; 
            cached_state_obj.filter_section_bottomsheet = false; 
            cached_state_obj.post_preview_bottomsheet = false; 
            cached_state_obj.post_nsfw_bottomsheet = false;

            return cached_state_obj
        }
    }

    set_preserved_state_data(preserved_state){
        if(Object.keys(preserved_state).length == 0) return;
        const state = structuredClone(this.state)
        Object.assign(state, preserved_state)
        this.setState(state)
    }











    componentDidUpdate(prevProps, prevState) {
        // keep Swiper in sync if state.page was changed by something other than a swipe
        if (prevState.page !== this.state.page && this.swiper) {
            const page_keys = /* (this.props.screensize == 's') ? this.page_keys2 : */ this.page_keys
            var pos = page_keys.indexOf(this.state.page);
            if (this.swiper.activeIndex !== pos) {
                this.swiper.slideTo(pos);
            }
        }
    }

    /* returns the tag object used for the main page */
    get_main_page_tag_object(page){
      if(page == '?'/* jobs_section */){
        var obj = {
          'i':{
              active:'e', 
          },
          'e':[
              ['or','',0], ['e','e.'+this.props.app_state.loc['1196']/* 'e.jobs' */,'e.'+this.props.app_state.loc['1197']/* 'e.contracts' */,'e.'+this.props.app_state.loc['1198']/* 'e.contractors' */, 'e.'+this.props.app_state.loc['1199']/* 'e.proposals' */, 'e.'+this.props.app_state.loc['1264s']/* 'e.nitro' */,'e.'+this.props.app_state.loc['1200']/* 'e.subscriptions' */, 'e.'+this.props.app_state.loc['1201']/* 'e.mail' */], [0]
          ],
        };

        obj[this.props.app_state.loc['1196']/* 'jobs' */] = [
            ['xor','e',1], [this.props.app_state.loc['1196']/* 'jobs' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' *//* , this.props.app_state.loc['1264bq'] *//* job-map 🗺️ */, this.props.app_state.loc['1205']/* 'applied' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, /* this.props.app_state.loc['1264c'] *//* 'job-notifications' */], [1],[1]
        ];

        obj[this.props.app_state.loc['1197']/* 'contracts' */] = [
            ['xor','e',1], [this.props.app_state.loc['1197']/* 'contracts' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1332e']/* 'main' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1206']/* 'entered' */, this.props.app_state.loc['1222']/* 'pinned' */, /* this.props.app_state.loc['1264d'] *//* 'contract-notifications' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1198']/* 'contractors' */] = [
            ['xor','e',1], [this.props.app_state.loc['1198']/* 'contractors' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' *//* , this.props.app_state.loc['1264br'] *//* contractor-map 🗺️ */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned' */, /* this.props.app_state.loc['1264e'] *//* 'contractor-notifications' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1199']/* 'proposals' */] = [
            ['xor','e',1], [this.props.app_state.loc['1199']/* 'proposals' */, this.props.app_state.loc['1264aa']/* 'main-contract' */,this.props.app_state.loc['1211']/* 'my-proposals' */, this.props.app_state.loc['1203']/* 'viewed' */, this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1200']/* 'subscriptions' */] = [
            ['xor','e',1], [this.props.app_state.loc['1200']/* 'subscriptions' */,this.props.app_state.loc['1202']/* 'all' */,this.props.app_state.loc['1207']/* 'paid' *//*, this.props.app_state.loc['1264cb'] *//* 'auto-stacked 🔁' */, this.props.app_state.loc['1332f']/* 'history' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, this.props.app_state.loc['1264b']/* upcoming */], [1],[1]
        ]

        obj[this.props.app_state.loc['1201']/* 'mail' */] = [
            ['xor','e',1], [this.props.app_state.loc['1201']/* 'mail' */,this.props.app_state.loc['1208']/* 'received' */,this.props.app_state.loc['1209']/* 'sent' */, this.props.app_state.loc['1210']/* 'active' */, this.props.app_state.loc['1264bo']/* 'direct-message 💬' *//* , this.props.app_state.loc['1593kn'] *//* 'calls ☎️' */, /* this.props.app_state.loc['1264f'] *//* 'mail-notifications' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1264s']/* 'nitro' */] = [
            ['xor','e',1], [this.props.app_state.loc['1264s']/* 'nitro' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1203']/* 'viewed' */, this.props.app_state.loc['1264t']/* 'bought' */, this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [1],[1]
        ]

        return obj;
      }
      else if(page == 'e'/* content_section */){
        var obj = {
          'i':{
              active:'e', 
          },
          'e':[
              ['or','',0], ['e','e.'+this.props.app_state.loc['1212']/* 'e.E5s' */,'e.'+this.props.app_state.loc['1213']/* 'e.posts' */,'e.'+this.props.app_state.loc['1214']/* 'e.channels' */, 'e.'+this.props.app_state.loc['1264ao']/* 'polls' */, 'e.'+this.props.app_state.loc['1215']/* 'e.storefront' */, 'e.'+this.props.app_state.loc['1216']/* 'e.bags' */, 'e.'+this.props.app_state.loc['1264k']/* 'e.audioport' */, 'e.'+this.props.app_state.loc['1264p']/* 'videoport' */], [0]
          ],
        }

        obj[this.props.app_state.loc['1212']/* 'E5s' */] = [
            ['xor','',0], [this.props.app_state.loc['1212']/* 'E5s' */,this.props.app_state.loc['1220']/* 'info ℹ️' */,this.props.app_state.loc['1221']/* 'blockexplorer 🗺️' */, this.props.app_state.loc['1593x']/* 'Watch 👁️' *//* , this.props.app_state.loc['1264bp'] *//* 'indexed-data 🔎' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1213']/* 'posts' */] = [
            ['xor','',0], [this.props.app_state.loc['1213']/* 'posts' */,this.props.app_state.loc['1202']/* 'all ♾️' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following 👥' */, this.props.app_state.loc['1264ah']/* 'tag-targeted 🎯' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned 📌' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1214']/* 'channels' */] = [
            ['xor','',0], [this.props.app_state.loc['1214']/* 'channels' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1215']/* 'storefront' */] = [
            ['xor','',0], [this.props.app_state.loc['1215']/* 'storefront' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264az']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, /* this.props.app_state.loc['1264g'] *//* 'storefront-notifications' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1216']/* 'bags' */] = [
            ['xor','e',1], [this.props.app_state.loc['1216']/* 'bags' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */, this.props.app_state.loc['1264ae']/* 'my-responses' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */,/* this.props.app_state.loc['1264h'] *//* 'bag-notifications' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1264k']/* 'audioport' */] = [
            ['xor','',0], [this.props.app_state.loc['1264k']/* 'audioport' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */, this.props.app_state.loc['1264l']/* 'acquired' */, this.props.app_state.loc['1264m']/* 'playlists 💽' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned' */, this.props.app_state.loc['c311ct']/* 'hidden 🗑️' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1264p']/* 'videoport' */] = [
            ['xor','',0], [this.props.app_state.loc['1264p']/* 'videoport' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */, this.props.app_state.loc['1264l']/* 'acquired ✅' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned' */, this.props.app_state.loc['c311ct']/* 'hidden 🗑️' */], [1],[1]
        ]

        obj[this.props.app_state.loc['1264ao']/* 'polls' */] = [
            ['xor','',0], [this.props.app_state.loc['1264ao']/* 'polls' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264bn']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned' */], [1],[1]
        ]

        return obj
      }
      else if(page == 'm'){
        return{
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e',this.props.app_state.loc['1264cd']/* 'map-data 🗺️' */], [1]
            ],
        };
      }
      else{/* wallet_section */
        var obj = {
          'i':{
              active:'e', 
          },
          'e':[
              ['xor','',0], ['e',this.props.app_state.loc['1264j']/* 'coins 🪙' */,this.props.app_state.loc['1217']/* 'ethers ⚗️' */, 'e.'+this.props.app_state.loc['1218']/* 'ends ☝️' */, 'e.'+this.props.app_state.loc['1219']/* 'spends 🫰' */, 'e.'+this.props.app_state.loc['1264bw']/* 'certificates' */, 'e.'+this.props.app_state.loc['1264bx']/* 'cross-exchanges' */,'e.'+this.props.app_state.loc['1264ai']/* 'bills' */, this.props.app_state.loc['1593gf']/* 'iTransfer 💳' */, /* this.props.app_state.loc['1264i'] */ /* 'wallet-notifications' */],[1]
          ],
        }

        obj[this.props.app_state.loc['1264ai']/* 'bills' */] = [
            ['xor','',0], [this.props.app_state.loc['1264ai']/* 'bills' */, this.props.app_state.loc['1264ak']/* 'received' */, this.props.app_state.loc['1264am']/* 'sent' */, this.props.app_state.loc['1264an']/* 'reucrring' */,this.props.app_state.loc['1222']/* 'pinned' */, ], [1],[1]
        ]

        obj[this.props.app_state.loc['1218']/* 'ends' */] = [
            ['xor','',0], [this.props.app_state.loc['1218']/* 'ends' */, this.props.app_state.loc['1202']/* 'all ♾️' */, this.props.app_state.loc['1264ba']/* 'main ⚫' */, this.props.app_state.loc['1264bf']/* 'E-Tokens 📈' */, this.props.app_state.loc['1264t']/* 'bought 👩‍💻' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [1],[1]
        ]

        obj[this.props.app_state.loc['1219']/* 'spends' */] = [
            ['xor','',0], [this.props.app_state.loc['1219']/* 'spends' */, this.props.app_state.loc['1202']/* 'all ♾️' */, this.props.app_state.loc['1264bb']/* 'main ⚪' */, this.props.app_state.loc['1264t']/* 'bought 👩‍💻' */, this.props.app_state.loc['1264bc']/* 'hyper 🌟' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [1],[1]
        ]

        obj[this.props.app_state.loc['1264bw']/* 'certificates' */] = [
            ['xor','',0], [this.props.app_state.loc['1264bw']/* 'certificates' */, this.props.app_state.loc['1202']/* 'all ♾️' */, this.props.app_state.loc['1264t']/* 'bought 👩‍💻' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [1],[1]
        ]

        obj[this.props.app_state.loc['1264bx']/* 'cross-exchanges' */] = [
            ['xor','',0], [this.props.app_state.loc['1264bx']/* 'cross-exchanges' */, this.props.app_state.loc['1202']/* 'all ♾️' *//* , this.props.app_state.loc['1264by'] *//* 'interacted 👩‍💻' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [1],[1]
        ]

        return obj
      }
    }

    


    
    render(){
        const filter = this.props.app_state.opened_bottomsheets2.length > 0 ? "blur(1px)" : "none";
        const transform = this.props.app_state.opened_bottomsheets2.length > 0 ? "scale(0.99)"/* "scale(1.01)" */ : "scale(1.0)"
        return(
            <div style={{
                filter: filter, 
                transform: transform, 
                transition: "transform 250ms ease, filter 250ms ease", 
                willChange: "transform, filter", 
                backgroundColor: this.props.theme['homepage_background_color'],
            }}>
                {this.render_data()}
            </div>
        )
    }

    render_location_pulse(){
        const c = this.get_my_state_color()
        // const color = this.props.theme['my_messages_color'][c]
        const colors = {
            'g':'rgba(86, 198, 127, 0.4)',
            'r':'rgba(210, 89, 89, 0.4)',
            'b':'rgba(92, 139, 210, 0.4)',
            'y':'rgba(211, 215, 83, 0.4)',
            'p':'rgba(200, 88, 206, 0.4)',
            'o':'rgba(210, 159, 83, 0.4)',
        }
        const color = colors[c]
        return(
            <div aria-hidden="true" style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                <style>{`
                    @keyframes location_pulse {
                        0%   { transform: scale(0.5); opacity: 0.6; }
                        100% { transform: scale(6);   opacity: 0; }
                    }
                `}</style>
                {[0, 1, 2].map((i) => (
                    <span key={i} style={{
                        position: 'absolute',
                        width: 200, height: 200,
                        borderRadius: '50%',
                        background: color,
                        animation: 'location_pulse 6s ease-out infinite',
                        animationDelay: `${(i*3)+3}s`,
                        willChange: 'transform, opacity'
                    }} />
                ))}
            </div>
        )
    }

    get_my_state_color(){
        const my_state_code = this.props.app_state.device_country_code
        const country_data = this.props.app_state.country_data

        var selected_objs = country_data.filter(function (el) {
            return (el['code'] === my_state_code)
        });

        var color = 'g'
        if(selected_objs.length > 0){
            color = selected_objs[0]['color'][0];
        }

        const current_theme_name = this.props.theme['name']
        const theme_obj = {}

        theme_obj[this.props.app_state.loc['1417']/* 'light' */] = color;
        theme_obj[this.props.app_state.loc['1418']/* 'dark' */] = color;
        theme_obj[this.props.app_state.loc['2740']/* midnight */] = color;
        theme_obj[this.props.app_state.loc['1593a']/* 'auto' */] = color;

        theme_obj[this.props.app_state.loc['2741']/* green */] = 'g'
        theme_obj[this.props.app_state.loc['3057']/* 'red' */] = 'r'
        theme_obj[this.props.app_state.loc['3059']/* 'blue' */] = 'b'
        theme_obj[this.props.app_state.loc['3061']/* 'yellow' */] = 'y'
        theme_obj[this.props.app_state.loc['3063']/* 'pink' */] = 'p'
        theme_obj[this.props.app_state.loc['3065']/* 'orange' */] = 'o'

        theme_obj[this.props.app_state.loc['3056']/* 'light-green' */] = 'g'
        theme_obj[this.props.app_state.loc['3058']/* 'light-red' */] = 'r'
        theme_obj[this.props.app_state.loc['3060']/* 'light-blue' */] = 'b'
        theme_obj[this.props.app_state.loc['3062']/* 'light-yellow' */] = 'y'
        theme_obj[this.props.app_state.loc['3064']/* 'light-pink' */] = 'p'
        theme_obj[this.props.app_state.loc['3066']/* 'light-orange' */] = 'o'

        return theme_obj[current_theme_name]
    }

    render_page_toast_container(){
        const os = getOS()
        const container_id = 'id3'
        return(
            <div>
                <ToastContainer limit={3} containerId={container_id}/>
            </div>
        )
    }

    render_ios_page_toast_container(){
        const os = getOS()
        const container_id = 'id3'
        return(
            <div>
                <ToastContainer limit={3} containerId={container_id}/>
            </div>
        )
    }

    render_data(){
        var size = this.props.screensize;
        var top_bar = 50;
        var middle = this.props.height-126;
        var width = this.props.width;
        var navbar_color = this.props.theme['nav_bar_color'];
        var background_color = this.props.theme['homepage_background_color'];
        var back = this.props.theme['background']
        if(this.props.app_state.theme_image != '') back = this.props.app_state.theme_image;

        const is_sharing = (this.props.app_state.is_sharing_location == true && this.props.app_state.broadcast_config['broadcast']['object'] != null) || (this.props.app_state.is_sharing_location == true && Object.keys(this.props.app_state.broadcast_config['private_sharing']).length > 0)

        if(size == 'l'){
            var middle = this.props.height-112;
            return (
                <div style={{'background-color':background_color, backgroundImage: `${this.props.linear_gradient_text(background_color)}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'overflow-y': 'hidden', 'overflow-x': 'hidden', 'padding':'0px',  position: 'relative',
                minHeight: '100vh'}}>
                    {is_sharing && this.render_location_pulse()}
                    <div style={{position: 'relative', zIndex: 1}}>
                        <div className="row" style={{height: this.props.height, width:'100%', 'padding':'0px 0px 0px 15px', 'margin':'0px', backgroundImage: `url(${back})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'overflow-y': 'hidden', 'overflow-x': 'hidden'}}>
                            {this.render_side_bar()}

                            <div className="col-11" style={{}} >
                                <div style={{height:top_bar, 'padding':'9px 0px 0px 5px'}}>
                                    {this.render_top_tag_bar(size, this.props.width)}
                                </div>
                                
                                {this.render_large_screen_ui(middle, size)}
                            </div>   
                        </div>
                    </div>
                        
                    {this.render_filter_section_bottomsheet()}
                    {this.render_post_preview_bottomsheet()}
                    {this.render_nsfw_preview_bottomsheet()}
                    {this.render_dialog_ui()}
                    {/* {this.render_page_toast_container()} */}
                </div>
            );
        }
        else if(size == 'm'){
            var middle = this.props.height-120;
            var bottom_bar = 65;
            var radius = '0px'
            var navbar_margin = '0px 0px 0px 0px'
            var navbar_width = this.props.width
            var tag_width = width
            var tag_bar_margin = '0px 0px 0px 0px'
            var border = '0px solid '+this.props.theme['card_shadow_color']
            var top_margin_for_middle = top_bar;
            var bottom_margin_for_middle = bottom_bar
            if(this.props.app_state.rounded_edges == this.props.app_state.loc['1593lj']/* 'rounded' */){
                bottom_bar = 61
                radius = '20px'
                navbar_margin = '0px 10px 4px 10px'
                navbar_width = this.props.width - 20
                tag_bar_margin = '8px 10px 0px 10px'
                tag_width = width-20
                middle -= 8
                // border = '1px solid '+this.props.theme['card_shadow_color']
                top_margin_for_middle += 9
                bottom_margin_for_middle = bottom_bar + 4
            }
            const os = getOS();
            return (
                <div style={{'background-color':background_color, 'overflow': 'hidden', backgroundImage: `${this.props.linear_gradient_text(background_color)}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'padding':'0px', 'margin':'0px', position: 'relative',
                minHeight: '100vh'}}>
                    {is_sharing && this.render_location_pulse()}
                    <div style={{position: 'relative', zIndex: 1, 'width': '100%'}}>
                        <div style={{backgroundImage: `url(${back})` , backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'overflow-y': 'hidden', 'overflow-x': 'hidden', 'padding':'0px', 'margin':'0px', 'width': '100%', position: 'absolute', zIndex: 1, 'height':'100%'}}>
                            {/* <div style={{height:top_bar, 'width': tag_width, 'padding':'9px 10px 0px 10px', 'overflow-y': 'hidden', 'overflow-x': 'hidden', backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", 'margin':tag_bar_margin, border:border}}>
                                {this.render_top_tag_bar(size, tag_width-7)}
                            </div> */}
                            
                            {/* <div style={{height:5}}/>
                            {os != 'Android' && os != 'iOS' ? this.render_post_details_with_orientation_for_non_touch_screens(middle, width, size) : this.render_post_details_with_orientation(middle, width, size)}
                            <div style={{height:5}}/>
                            
                            <div style={{height:bottom_bar, width: navbar_width, 'background-color':  navbar_color, 'border-radius': radius, 'padding':'0px 0px 0px 0px', 'margin':navbar_margin, backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", 'overflow-y': 'hidden', 'overflow-x': 'hidden', border: border}}>
                                {this.render_navbar_button_group(size, navbar_width)}
                            </div> */}
                        </div>
                        <div style={{position: 'absolute', zIndex: 4, 'width': '100%'}}>
                            <div style={{height:top_bar, 'width': tag_width, 'padding':'9px 10px 0px 10px', 'overflow-y': 'hidden', 'overflow-x': 'hidden', backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", 'margin':tag_bar_margin, border:border}}>
                                {this.render_top_tag_bar(size, tag_width-7)}
                            </div>
                        </div>
                        <div style={{position: 'absolute', zIndex: 2, 'width': '100%'}}>
                            {os != 'Android' && os != 'iOS' ? this.render_post_details_with_orientation_for_non_touch_screens(middle, width, size, top_margin_for_middle, bottom_margin_for_middle) : this.render_post_details_with_orientation(middle, width, size, top_margin_for_middle, bottom_margin_for_middle)}
                            <div style={{height:5+top_margin_for_middle}}/>
                            
                            <div style={{height:bottom_bar, width: navbar_width, 'background-color':  navbar_color, 'border-radius': radius, 'padding':'0px 0px 0px 0px', 'margin':navbar_margin, backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", 'overflow-y': 'hidden', 'overflow-x': 'hidden', border: border}}>
                                {this.render_navbar_button_group(size, navbar_width)}
                            </div>
                        </div>
                    </div>
                        
                    {this.render_filter_section_bottomsheet()}
                    {this.render_post_preview_bottomsheet()}
                    {this.render_nsfw_preview_bottomsheet()}
                    {this.render_dialog_ui()}
                    {/* {this.render_page_toast_container()} */}
                </div>
            );
        }
        else if(size == 's'){
            var bottom_bar = 85;
            var radius = '0px'
            const selected_item = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)
            let x = 85
            // let x2 = 129
            // if(this.state.page == 'w' && (selected_item == this.props.app_state.loc['1264j']/* 'coins 🪙' */ || selected_item == this.props.app_state.loc['1217']/* 'ethers ⚗️' */)){
            //     x2 = 134
            // }
            
            var navbar_margin = '0px 0px 0px 0px'
            var navbar_width = this.props.width
            var w = this.props.width
            var border = '0px solid '+this.props.theme['card_shadow_color']
            if(this.props.app_state.rounded_edges == this.props.app_state.loc['1593lj']/* 'rounded' */){
                bottom_bar = 72
                radius = '20px'
                
                navbar_margin = '0px 10px 15px 10px'
                navbar_width = this.props.width - 20
                w = this.props.width - 20
                x = 72
                x += 6;
                // border = '1px solid '+this.props.theme['card_shadow_color']
            }

            const minimalist_mode_enabled = this.props.is_minimalist_mode_enabled() && this.props.app_state.minimalist_mode != 'e'
            
            return(
                <div style={{'background-color':background_color, backgroundImage: `${this.props.linear_gradient_text(background_color)}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', position: 'relative',
                minHeight: '100vh'}}>
                    {is_sharing && this.render_location_pulse()}
                    <div style={{position: 'relative', zIndex: 1}}>
                        <div style={{height: this.props.height, width:'100%', backgroundImage: `url(${back})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'overflow-y': 'hidden', 'overflow-x': 'hidden'}}>
                            <div style={{position: 'relative', zIndex: 2, minHeight: '100vh'}}>
                                <div style={{position: 'absolute', zIndex: 3}}>
                                    {minimalist_mode_enabled == false ? this.render_small_screen_size_ui(size, top_bar, width) : (
                                        <div style={{height:this.props.height, width:width, 'padding':'5px 5px 0px 5px'}}>
                                            {this.render_post_list_group(size, this.props.height, width)}
                                        </div>
                                    )}
                                </div>
                                {minimalist_mode_enabled == false && (
                                    <div style={{position: 'absolute', zIndex: 4, marginTop:this.props.height-x}}>
                                        <div style={{height:bottom_bar, width:navbar_width, 'background-color': navbar_color,'display':'flex', 'align-items': 'center', 'border-radius': radius, 'padding':'0px 0px 0px 0px', 'margin':navbar_margin, backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", 'overflow-y': 'hidden', 'overflow-x': 'hidden', border: border}}>
                                            {this.render_navbar_button_group(size, navbar_width)}
                                        </div>
                                    </div>
                                )}
                                {this.props.app_state.active_full_stack_snap_point == '705px' && (
                                    <div style={{position: 'absolute', zIndex: 6}} onTouchStart={(e) => e.stopPropagation()} onTouchMove={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} onMouseMove={(e) => e.stopPropagation()}>
                                        <div style={{width: this.props.width, height: this.props.height, 'background-color': "rgba(28, 28, 28, 0.5)", backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", transition: "transform 250ms ease, filter 250ms ease", willChange: "transform, filter",}} onClick={() => this.props.close_snap_point_if_opened()}/>
                                    </div>
                                )}
                            </div>
                            
                            
                            

                            {this.props.render_stack_bottomsheet_snapped(this.render_top_tag_bar(size, w))}
                            {this.render_view_object_bottomsheet()}
                            {this.render_filter_section_bottomsheet()}
                            {this.render_post_preview_bottomsheet()}
                            {this.render_nsfw_preview_bottomsheet()}
                            {this.render_dialog_ui()}
                            {/* {this.render_page_toast_container()} */}
                        </div>
                    </div>    
                </div>
            )
        }
        else{
            return(
                <div style={{height: this.props.height, width:'100%','display': 'flex', 'align-items':'center','justify-content':'center', 'background-color':background_color}}>
                    <img src={this.props.app_state.theme['letter']} style={{height:'auto',width:'18%'}} />
                </div>
            );
        }

    }

    render_large_screen_ui(middle, size){
        var width = this.props.width;
        var orientation = this.props.details_orientation;
        if(width < 1100){
            //large
            const list_width = ((width*(11/12)-25)*(5/12))-20
            if(orientation == this.props.app_state.loc['1420']/* 'left' */){
                return(
                    <div>
                        <div className="row" style={{height:(middle+54), 'padding':'0px 10px 0px 15px'}}>
                            <div ref={this.details_container} className="col-7" style={{'padding':'3px 0px 0px 0px', 'margin':'0px 0px 0px 0px', 'background-color':this.props.theme['nav_bar_color'], backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)",'border-radius': '15px', height: (middle+55), backgroundImage: `${this.props.linear_gradient_text(this.props.theme['nav_bar_color'])}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'box-shadow': '0px 0px 1px 1px '+this.props.theme['card_shadow_color']}}>
                                {this.render_post_detail_object(size, (middle+50), this.state.details_container_width)}
                            </div>

                            <div ref={this.posts_container} className="col-5" style={{height: (middle+55)}}>
                                {this.render_post_list_group(size, (middle+133), list_width)}
                            </div>
                        </div>
                    </div>
                )
            }else{
                return(
                    <div>
                        <div className="row" style={{height:(middle+54), 'padding':'0px 10px 0px 15px'}}>
                            <div ref={this.posts_container} className="col-5" style={{height: (middle+55)}}>
                                {this.render_post_list_group(size, (middle+133), list_width)}
                            </div>
                            
                            <div ref={this.details_container} className="col-7" style={{'padding':'3px 0px 0px 0px', 'margin':'0px 0px 0px 0px', 'background-color':this.props.theme['nav_bar_color'], backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)",'border-radius': '15px', height: (middle+55), backgroundImage: `${this.props.linear_gradient_text(this.props.theme['nav_bar_color'])}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'box-shadow': '0px 0px 1px 1px '+this.props.theme['card_shadow_color']}}>
                                {this.render_post_detail_object(size, (middle+50), this.state.details_container_width)}
                            </div>
                        </div>
                    </div>
                )
            }
        }else{
            //extra-large
            const list_width = ((width*(11/12)-25)*(4/12))-20
            if(orientation == this.props.app_state.loc['1420']/* 'left' */){
                return(
                    <div>
                        <div className="row" style={{height:(middle+54), 'padding':'0px 1px 0px 15px'}}>
                            <div className="col-4" style={{height: (middle+55)}}>
                                {this.render_metrics_section((middle+55))}
                            </div>
                            
                            <div ref={this.details_container} className="col-4" style={{'padding':'3px 0px 0px 0px', 'margin':'0px 0px 0px 0px', 'background-color':this.props.theme['nav_bar_color'], backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)",'border-radius': '15px', height: (middle+55), backgroundImage: `${this.props.linear_gradient_text(this.props.theme['nav_bar_color'])}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'box-shadow': '0px 0px 1px 1px '+this.props.theme['card_shadow_color']}}>
                                {this.render_post_detail_object(size, (middle+50), this.state.details_container_width)}
                            </div>

                            <div ref={this.posts_container} className="col-4" style={{height: (middle+55)}}>
                                {this.render_post_list_group(size, (middle+133), list_width)}
                            </div>
                            
                        </div>
                    </div>
                ) 
            }else{
                return(
                    <div>
                        <div className="row" style={{height:(middle+54), 'padding':'0px 1px 0px 15px'}}>
                            <div ref={this.posts_container} className="col-4" style={{height: (middle+55)}}>
                                {this.render_post_list_group(size, (middle+133), list_width)}
                            </div>
                            
                            <div ref={this.details_container} className="col-4" style={{'padding':'3px 0px 0px 0px', 'margin':'0px 0px 0px 0px', 'background-color':this.props.theme['nav_bar_color'], backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)",'border-radius': '15px', height: (middle+55), backgroundImage: `${this.props.linear_gradient_text(this.props.theme['nav_bar_color'])}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'box-shadow': '0px 0px 1px 1px '+this.props.theme['card_shadow_color']}}>
                                {this.render_post_detail_object(size, (middle+50), this.state.details_container_width)}
                            </div>
                            
                            <div className="col-4" style={{height: (middle+55)}}>
                                {this.render_metrics_section((middle+55))}
                            </div>

                        </div>
                    </div>
                ) 
            }
        }
    }

    render_small_screen_size_ui(size, top_bar, width){
        var orientation = this.props.app_state.homepage_tags_position
        const selected_item = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)
        let x = 134
        // if(this.state.page == 'w' && (selected_item == this.props.app_state.loc['1264j']/* 'coins 🪙' */ || selected_item == this.props.app_state.loc['1217']/* 'ethers ⚗️' */)){
        //     x = 134
        // }


        if(orientation == this.props.app_state.loc['1593k']/* top */){
            var navbar_margin = '0px 0px 0px 0px'
            var radius = '0px'
            var w = this.props.width
            var tag_width = width
            var border = '0px solid '+this.props.theme['card_shadow_color']
            if(this.props.app_state.rounded_edges == this.props.app_state.loc['1593lj']/* 'rounded' */){
                navbar_margin = '8px 10px 0px 10px'
                var radius = '20px'
                w = this.props.width-20
                tag_width = this.props.width-20
                x += 6;
                // border = '1px solid '+this.props.theme['card_shadow_color']
            }
            return(
                <div style={{position: 'relative', minHeight: '100vh'}}>
                    {this.state.page != 'm' && (
                        <div style={{height:top_bar, width:tag_width, 'padding':'7px 0px 0px 0px', backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", 'border-radius': radius, 'margin':navbar_margin,position: 'absolute', zIndex: 5, border: border}}>
                            {this.render_top_tag_bar(size, w)}
                        </div>
                    )}
                    
                    
                    <div style={{height:'auto', width:width, 'padding':'0px 5px 0px 5px', position: 'absolute', zIndex: 3, pointerEvents: this.state.is_showing_search_bar ? 'auto' : 'none',}}>
                        {this.render_post_list_group(size, this.props.height, width)}
                    </div>

                    <div style={{height:this.props.height, width:width, 'padding':'0px 5px 0px 5px', position: 'absolute', zIndex: 1}}>
                        {this.render_post_list_group(size, this.props.height, width, true)}
                    </div>
                </div>
            )
        }else{
            var navbar_margin = `${this.props.height-x}px 0px 0px 0px`
            var radius = '0px'
            var w = this.props.width
            var tag_width = width
            var border = '0px solid '+this.props.theme['card_shadow_color']
            if(this.props.app_state.rounded_edges == this.props.app_state.loc['1593lj']/* 'rounded' */){
                var radius = '20px'
                w = this.props.width-20
                tag_width = this.props.width-20
                x += 6;
                navbar_margin = `${this.props.height-x}px 10px 8px 10px`
                // border = '1px solid '+this.props.theme['card_shadow_color']
            }
            return(
                <div style={{position: 'relative', minHeight: '100vh'}}>
                    <div style={{height:'auto', width:width, 'padding':'5px 5px 0px 5px', position: 'absolute', zIndex: 3}}>
                        {this.render_post_list_group(size, this.props.height-x, width)}
                    </div>

                    <div style={{height:this.props.height, width:width, 'padding':'0px 5px 0px 5px', position: 'absolute', zIndex: 1}}>
                        {this.render_post_list_group(size, this.props.height, width, true)}
                    </div>

                    {this.state.page != 'm' && (
                        <div style={{height:top_bar, width:tag_width, 'padding':'7px 0px 0px 0px', backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", 'border-radius': radius, 'margin':navbar_margin, position: 'absolute', zIndex: 5, border: border}}>
                            {this.render_top_tag_bar(size, w)}
                        </div>
                    )}
                    
                </div>
            )
            // return(
            //     <div>
            //         <div style={{height:this.props.height-x, width:width, 'padding':'5px 5px 0px 5px'}}>
            //             {this.render_post_list_group(size, this.props.height-x, width)}
            //         </div>
            //         <div style={{height:top_bar, width:tag_width, 'padding':'7px 0px 0px 0px', backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", 'border-radius': radius, 'margin':navbar_margin,}}>
            //             {this.render_top_tag_bar(size, w)}
            //         </div>
            //     </div>
            // )
        }
    }

    render_side_bar(){
        var size = this.props.screensize;
        var top_bar = 50;
        var middle = this.props.height-126;
        var bottom_bar = 75;
        var width = this.props.width;
        var navbar_color = this.props.theme['nav_bar_color2'];
        var background_color = this.props.theme['homepage_background_color'];
        var back = this.props.theme['background']
        var bar_width = 77
        return(
            <div className="col-1" style={{'margin':'20px 0px 2px 0px', border: '0px solid '+this.props.theme['card_shadow_color']}}>
                <div style={{height:15, width:bar_width, 'background-color': navbar_color,'border-radius': '20px 20px 0px 0px', opacity:0.25}}/>
                <div style={{height:15, width:bar_width, 'background-color': navbar_color, opacity:0.35,}}/>
                <div style={{height:15, width:bar_width, 'background-color': navbar_color, opacity:0.55,}}/>
                <div style={{height:15, width:bar_width, 'background-color': navbar_color, opacity:0.75,}}/>
                <div style={{height:(this.props.height-89), width:bar_width, 'background-color':  navbar_color,'border-radius': '0px 0px 20px 20px', backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)"}}>
                    {this.render_navbar_button_group(size)}
                </div>
            </div>
        )
    }

    render_post_details_with_orientation_for_non_touch_screens(middle, width, size, top_bar, bottom_bar){
        var orientation = this.props.details_orientation;
        var h = middle + bottom_bar
        var w = this.props.width/2
        if(orientation == this.props.app_state.loc['1419']/* 'right' */){
            return(
                <div className="row" style={{height:middle, width:width-10, 'margin':'0px 0px 0px 0px'}}>
                    <div className="col-6" style={{}}>
                        {this.render_post_list_group(size, h+10, ((width/2)-25))}
                    </div>

                    <div className="col-6" style={{'padding':'3px 1px 0px 0px', 'background-color':this.props.theme['nav_bar_color'], backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)",'border-radius': '15px', height: (middle), backgroundImage: `${this.props.linear_gradient_text(this.props.theme['nav_bar_color'])}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'box-shadow': '0px 0px 1px 1px '+this.props.theme['card_shadow_color'], marginTop: top_bar}}>
                        {this.render_post_detail_object(size, h, w)}
                    </div>

                </div>
            );
        }else{
            return(
                <div className="row" style={{height:middle, width:width-10, 'margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 15px'}}>
                    <div className="col-6" style={{'padding':'3px 1px 0px 0px', 'background-color':this.props.theme['nav_bar_color'], backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)",'border-radius': '15px', height: (middle), backgroundImage: `${this.props.linear_gradient_text(this.props.theme['nav_bar_color'])}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', 'box-shadow': '0px 0px 1px 1px '+this.props.theme['card_shadow_color'], marginTop: top_bar}}>
                        {this.render_post_detail_object(size, h, w)}
                    </div>

                    <div className="col-6" style={{}}>
                        {this.render_post_list_group(size, h+10, ((width/2)-25))}
                    </div>

                </div>
            );
        }
    }

    isRightOriented = () => {
        return this.props.details_orientation === this.props.app_state.loc['1419']/* 'right' */;
    };

    handlePointerDown = (e) => {
        const row = this.rowRef.current;
        if (!row) return;
        const rect = row.getBoundingClientRect();
        const x = e.clientX - rect.left;

        const nearLeft = x <= this.edgeZone;
        const nearRight = x >= rect.width - this.edgeZone;
        // console.log('dragger', 'nearLeft', nearLeft, 'nearRight', nearRight)
        if (!nearLeft && !nearRight) return; // only start the gesture from an edge

        this.pointerId = e.pointerId;
        this.startX = e.clientX;
        this.startY = e.clientY;
        this.startedFromLeft = nearLeft;
        this.startedFromRight = nearRight;
        this.rowWidth = rect.width;

        row.setPointerCapture(e.pointerId);
        this.setState({ isDragging: true, dragProgress: 0 });
    };

    handlePointerMove = (e) => {
        if (this.pointerId === null || e.pointerId !== this.pointerId) return;
        const dx = e.clientX - this.startX;
        const dy = e.clientY - this.startY;

        // mostly-vertical movement -> let it be a scroll, not a flip
        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) return;

        const validDirection = (this.startedFromLeft && dx > 0) || (this.startedFromRight && dx < 0);

        const progress = validDirection ? Math.min(Math.abs(dx) / (this.rowWidth / 2), 1) : 0;

        // if (progress > this.commitThreshold) {
        //     const next = this.isRightOriented() ? this.props.app_state.loc['1420'] : this.props.app_state.loc['1419'];
        //     console.log( 'dragger', 'setting orientation to', next );
        //     this.props.when_details_orientation_changed(next);
        // }

        // console.log('dragger', 'progress', progress)
        this.setState({ dragProgress: progress });
    };

    handlePointerUp = (e) => {
        if (this.pointerId === null || e.pointerId !== this.pointerId) return;
        this.pointerId = null;

        if (this.state.dragProgress > this.commitThreshold) {
            const next = this.isRightOriented()
                ? this.props.app_state.loc['1420']/* 'left' */
                : this.props.app_state.loc['1419']/* 'right' */;//original
            console.log('dragger', 'setting orientation to ', next)
            this.props.when_details_orientation_changed(next);
        }
        this.setState({ isDragging: false, dragProgress: 0 });
    };

    render_post_details_with_orientation(middle, width, size, top_bar, bottom_bar) {
        const h = middle + bottom_bar;
        const w = this.props.width / 2;
        const isRight = this.isRightOriented();
        const { dragProgress, isDragging } = this.state;

        const listTranslate = (isRight ? dragProgress : -dragProgress) * 100;
        const detailTranslate = (isRight ? -dragProgress : dragProgress) * 100;
        const transition = isDragging ? 'none' : 'transform 0.25s ease';

        if(isRight == true){
            return (
                <div
                    className="row"
                    ref={this.rowRef}
                    onPointerDown={this.handlePointerDown}
                    onPointerMove={this.handlePointerMove}
                    onPointerUp={this.handlePointerUp}
                    onPointerCancel={this.handlePointerUp}
                    style={{
                        height: middle,
                        width: width - 10,
                        margin: '0px',
                        position: 'relative',
                        touchAction: 'pan-y',
                    }}>
                        <div
                            className="col-6" 
                            style={{ 
                                transform: `translateX(${listTranslate}%)`, 
                                transition 
                            }}
                        >
                            {this.render_post_list_group(size, h + 10, w)}
                        </div>

                        <div
                            className="col-6"
                            style={{
                                padding: '3px 1px 0px 0px',
                                backgroundColor: this.props.theme['nav_bar_color'],
                                backdropFilter: 'blur(5px)',
                                WebkitBackdropFilter: 'blur(5px)',
                                borderRadius: '15px',
                                height: middle,
                                backgroundImage: `${this.props.linear_gradient_text(this.props.theme['nav_bar_color'])}, url(${this.props.get_default_background()})`,
                                backgroundRepeat: 'no-repeat',
                                backgroundSize: 'cover',
                                boxShadow: '0px 0px 1px 1px ' + this.props.theme['card_shadow_color'],
                                transform: `translateX(${detailTranslate}%)`,
                                transition,
                                marginTop: top_bar,
                            }}
                        >
                            {this.render_post_detail_object(size, h, w)}
                        </div>
                </div>
            );
        }

        //its left oriented now.
        return (
            <div
                className="row"
                ref={this.rowRef}
                onPointerDown={this.handlePointerDown}
                onPointerMove={this.handlePointerMove}
                onPointerUp={this.handlePointerUp}
                onPointerCancel={this.handlePointerUp}
                style={{
                    height: middle,
                    width: width - 10,
                    margin: '0px',
                    position: 'relative',
                    touchAction: 'pan-y',
                    padding: '0px 0px 0px 15px'
                }}>
                    <div
                        className="col-6"
                        style={{
                            padding: '3px 1px 0px 0px',
                            backgroundColor: this.props.theme['nav_bar_color'],
                            backdropFilter: 'blur(5px)',
                            WebkitBackdropFilter: 'blur(5px)',
                            borderRadius: '15px',
                            height: middle,
                            backgroundImage: `${this.props.linear_gradient_text(this.props.theme['nav_bar_color'])}, url(${this.props.get_default_background()})`,
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: 'cover',
                            boxShadow: '0px 0px 1px 1px ' + this.props.theme['card_shadow_color'],
                            transform: `translateX(${detailTranslate}%)`,
                            transition,
                            marginTop: top_bar,
                        }}
                    >
                        {this.render_post_detail_object(size, h, w)}
                    </div>

                    <div 
                        className="col-6" 
                        style={{ 
                            transform: `translateX(${listTranslate}%)`, 
                            transition 
                        }}
                    >
                        {this.render_post_list_group(size, h + 10, w)}
                    </div>
            </div>
        );
    }

    renderBottomSheet(view, open, onOpenChange, height) {
        var background_color = this.props.theme['send_receive_ether_background_color'];
        const padding = this.props.app_state.rounded_edges == this.props.app_state.loc['1593li']/* sharp */ ? 0 : 0;
        const radius = this.props.app_state.rounded_edges == this.props.app_state.loc['1593li']/* sharp */ ? '0px' : '35px 35px 0px 0px';
        const is_bottomsheet_at_top = this.props.is_function_at_complete_top_of_stack(onOpenChange.name)
        const filter = is_bottomsheet_at_top == false ? "blur(1px)" : "none";
        const transform = is_bottomsheet_at_top == false ? "scale(0.99)" : "scale(1.0)"
        const obstruction_height = this.props.app_state.obstruction_height || 0
        return(
        <Drawer.Root open={open} onOpenChange={onOpenChange.bind(this)} repositionInputs={false}>
            <Drawer.Portal>
            <Drawer.Overlay style={{ position: "fixed", inset: 0, background: "rgba(28, 28, 28, 0.5)" }}/>
            <Drawer.Content style={{height: height-padding, position: "fixed", bottom: padding+obstruction_height, left: padding, right: padding, background: "transparent", display: "flex", flexDirection: "column", outline:'none'}}>
                <div style={{ height: height, 'background-color':background_color, 'border-style': 'solid', 'border-color': 'transparent', 'border-radius': radius, 'margin': `0px 0px 0px 0px`, 'padding':'0px 0px 0px 0px', backgroundImage: `${this.props.linear_gradient_text(background_color)}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', filter: filter, transform: transform, transition: "transform 250ms ease, filter 250ms ease", willChange: "transform, filter",}}>
                {view}
                </div>
            </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
        )
    }






    render_view_object_bottomsheet(){
        if(this.state.view_post_bottomsheet2 != true) return;
        var background_color = this.props.theme['send_receive_ether_background_color'];
        var overlay_background = this.props.theme['send_receive_ether_overlay_background'];
        var size = this.props.screensize;
        var os = getOS()
        return this.renderBottomSheet(
            this.render_post_detail_object(size, this.props.height-40, this.props.width),
            this.state.view_post_bottomsheet,
            this.open_view_object_bottomsheet,
            this.props.height-40
        )
        // if(os == 'iOS'){
        //     return(
        //         <Sheet isOpen={this.state.view_post_bottomsheet} onClose={this.open_view_object_bottomsheet.bind(this)} detent="content-height" disableDrag={true}>
        //             <Sheet.Container>
        //                 <Sheet.Content>
        //                     <div style={{ height: this.props.height-1, 'background-color':background_color, 'border-style': 'solid', 'border-color': 'transparent', 'border-radius': '0px 0px 0px 0px','margin': '0px 0px 0px 0px', 'padding':'0px 0px 0px 0px', backgroundImage: `${this.props.linear_gradient_text(background_color)}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', }}>
        //                         {this.render_post_detail_object(size, this.props.height-40, this.props.width)}
        //                     </div>
        //                 </Sheet.Content>
        //                 {this.render_ios_page_toast_container()}
        //             </Sheet.Container>
        //             <Sheet.Backdrop onTap={()=> this.open_view_object_bottomsheet()}/>
        //         </Sheet>
        //     )
        // }
        // var m = '0px -11px 0px 0px';
        // m = '0px 0px 0px 0px'
        // return(
        //     <SwipeableBottomSheet /* fullScreen={true} */ swipeableViewsProps={{ disabled: true }}  overflowHeight={0} marginTop={0} onChange={this.open_view_object_bottomsheet.bind(this)} open={this.state.view_post_bottomsheet} style={{'z-index':'5',}} bodyStyle={{'background-color': 'transparent', 'margin':m, 'padding':'0px 0px 0px 0px'}} overlayStyle={{'background-color': overlay_background}}>
        //         <div style={{ height: this.props.height-40, 'background-color':background_color, 'border-style': 'solid', 'border-color': 'transparent', 'border-radius': '5px 5px 0px 0px','margin': '0px 0px 0px 0px', 'padding':'0px 0px 0px 0px', backgroundImage: `${this.props.linear_gradient_text(background_color)}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', }}>
        //             {this.render_post_detail_object(size, this.props.height-40, this.props.width)}
        //         </div>
        //     </SwipeableBottomSheet>
        // )

    }

    open_view_object_bottomsheet(){
        this.props.when_bottomsheet_opened_or_closed('open_view_object_bottomsheet')
        if(this.state.view_post_bottomsheet == true){
            //closing
            this.setState({view_post_bottomsheet: !this.state.view_post_bottomsheet});
            var me = this;
            setTimeout(function() {
                me.setState({view_post_bottomsheet2: false});
            }, (1 * 1000));
        }else{
            //opening
            this.setState({view_post_bottomsheet2: true});
            var me = this;
            setTimeout(function() {
                if(me.state != null){
                me.setState({view_post_bottomsheet: !me.state.view_post_bottomsheet});
                }
            }, (1 * 200));
        }
    }

    call_bottomsheet_function(function_name){
        this[function_name]();
    }

    render_navbar_button_group(size, navbar_width){
        var line_margin = '0px '+this.get_navbar_line_margin_percentage()+' 0px 0px'
        if(size == 'm'){
            var padding_object_width = '5px 0px 0px 35px'
            if(this.props.app_state.rounded_edges == this.props.app_state.loc['1593lj']/* 'rounded' */){
                padding_object_width = '5px 0px 0px 45px'
            }
            return (
                <div className="row" style={{'padding':'0px 0px 0px 10px', height:'100%', width:navbar_width}}>
                        <div className="col" style={{'background-color': this.get_navbar_normal_or_highlighted_button_background('?'),'padding': padding_object_width, 'border-radius': '0px 0px 0px 0px', position: 'relative'}} onClick={()=> this.when_bottom_navbar_button_clicked('?')}>
                            {this.render_navbar_button('l','4px 0px 0px 17px', this.props.theme['JobIcon'], 'auto', '70px','3px 12px 3px 19px','????',this.props.app_state.loc['1223']/* 'Work Contracts' */, this.get_notification_count('?'))}
                        </div>

                        <div className="col" style={{'padding':'5px 0px 0px 15px','background-color': this.get_navbar_normal_or_highlighted_button_background('e'), position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('e')}>
                            {this.render_navbar_button('l','5px 0px 0px 14px', this.props.theme['ExploreIcon'], 'auto', '60px','5px 11px 0px 20px',this.props.app_state.loc['1224']/* 'Explore' */,this.props.app_state.loc['1225']/* 'Deployed E5s' */, this.get_notification_count('e'))}
                        </div>

                        <div className="col" style={{'padding':'5px 0px 0px 15px', 'background-color': this.get_navbar_normal_or_highlighted_button_background('w'), position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('w')}>
                            {this.render_navbar_button('l','5px 0px 0px 23px', this.props.theme['WalletIcon'], 'auto', '70px','5px 10px 6px 17px',this.props.app_state.loc['1226']/* 'Wallet' */,this.props.app_state.loc['1227']/* 'Coin & Tokens' */, this.get_notification_count('w'))}
                        </div>
                        
                        <div className="col" style={{'padding':'5px 0px 0px 15px', position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('s')}>
                            {this.render_navbar_button('l','5px 0px 0px 14px', this.props.theme['StackIcon'], 'auto', '59px','3px 11px 2px 12px',this.props.app_state.loc['1228']/* 'Stack' */,this.props.app_state.loc['1229']/* 'Runs on e' */, this.get_notification_count('s'))}
                        </div>
                </div>
            );
        }
        else if(size == 's'){
            var padding_object_width = '0px 0px 0px 15px'
            if(this.props.app_state.rounded_edges == this.props.app_state.loc['1593lj']/* 'rounded' */){
                padding_object_width = '0px 0px 0px 25px'
            }
            return(
                <div className="row" style={{'padding':'0px 0px 0px 0px','display':'flex', 'align-items': 'center', height:'100%', width:navbar_width}}>
                    <div className="col" style={{height: '100%', width:'100%', padding: padding_object_width, 'background-color': this.get_navbar_normal_or_highlighted_button_background('?'), position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('?')}>
                        {this.render_navbar_button('s','0px 0px 0px 0px', this.props.theme['JobIcon'], 'auto', '38px','5px 0px 0px 0px','????',this.props.app_state.loc['1223']/* 'Work Contracts' */, this.get_notification_count('?'))}
                    </div>

                    <div className="col" style={{height: '100%', width:'100%', padding:'0px 0px 0px 1px', 'background-color': this.get_navbar_normal_or_highlighted_button_background('e'), position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('e')}>
                        {this.render_navbar_button('s','0px 0px 0px 4px', this.props.theme['ExploreIcon'], 'auto', '30px','5px 0px 0px 0px',this.props.app_state.loc['1224']/* 'Explore' */,this.props.app_state.loc['1225']/* 'Deployed E5s' */, this.get_notification_count('e'))}
                    </div>

                    <div className="col" style={{height: '100%', width:'100%', padding:'0px 0px 0px 1px', 'background-color': this.get_navbar_normal_or_highlighted_button_background('w'), position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('w')}>
                        {this.render_navbar_button('s','0px 0px 0px 4px', this.props.theme['WalletIcon'], 'auto', '43px','6px 0px 0px 0px',this.props.app_state.loc['1226']/* 'Wallet' */,this.props.app_state.loc['1227']/* 'Coin & Tokens' */, this.get_notification_count('w'))}
                        
                    </div>

                    <div className="col" style={{height: '100%', width:'100%', padding:'5px 0px 0px 1px', position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('s')}>
                        {this.render_navbar_button('s','0px 0px 0px 4px', this.props.theme['StackIcon'], 'auto', '31px','4px 0px 0px 0px',this.props.app_state.loc['1228']/* 'Stack' */,this.props.app_state.loc['1229']/* 'Runs on e' */, this.get_notification_count('s'))}
                    </div>
                </div>
            );
        }
        else if(size == 'l' || size == 'xl'){
            return ( 
                <div style={{height: '100%', width:'100%', padding:'5px 0px 0px 0px'}}>
                  <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': line_margin}}/>
                  <div style={{'background-color':this.get_navbar_normal_or_highlighted_button_background('?'), padding:'0px 5px 0px 0px', position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('?')}>
                      {this.render_navbar_button('s', '1px 0px 10px 6px', this.props.theme['JobIcon'], 'auto', '60px','5px 12px 0px 11px','????',this.props.app_state.loc['1223']/* 'Work Contracts' */, this.get_notification_count('?'))} 
                  </div>
                

                  <div style={{height:'1px', 'background-color':'transparent', 'margin': '20px 12px 5px 0px'}}/>
                  <div style={{'background-color':this.get_navbar_normal_or_highlighted_button_background('e'), padding:'0px 5px 0px 0px', position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('e')}>
                      {this.render_navbar_button('s', '0px 0px 10px 9px', this.props.theme['ExploreIcon'], 'auto', '50px','5px 11px 0px 10px',this.props.app_state.loc['1224']/* 'Explore' */,this.props.app_state.loc['1225']/* 'Deployed E5s' */, this.get_notification_count('e'))}
                      
                  </div>
                

                  <div style={{height:'1px', 'background-color':'transparent', 'margin': '20px 12px 5px 0px'}}/>
                  <div style={{'background-color':this.get_navbar_normal_or_highlighted_button_background('w'), padding:'0px 5px 0px 0px', position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('w')}>
                    {this.render_navbar_button('s', '0px 0px 10px 9px', this.props.theme['WalletIcon'], 'auto', '55px','5px 10px 4px 10px',this.props.app_state.loc['1226']/* 'Wallet' */,this.props.app_state.loc['1227']/* 'Coin & Tokens' */, this.get_notification_count('w'))}
                  </div>
                

                  <div style={{height:'1px', 'background-color':'transparent', 'margin': '10px 12px '+(this.props.height-460)+'px 0px'}} />
                    <div style={{'background-color':'transparent', padding:'0px 5px 0px 0px', position: 'relative'}} onClick={() => this.when_bottom_navbar_button_clicked('s')}>
                        {this.render_navbar_button('s', '0px 0px 0px 9px', this.props.theme['StackIcon'], 'auto', '50px','1px 11px 2px 12px',this.props.app_state.loc['1228']/* 'Stack' */,this.props.app_state.loc['1229']/* 'Runs on e' */, this.get_notification_count('s'))}
                    </div>
                  <div style={{height:'1px', 'background-color':'transparent', 'margin': '0px 12px 5px 0px'}}/>
                </div>  
            );
        }
    }

    /* returns if button selected is highlighted */
    get_navbar_normal_or_highlighted_button_background(val){
        var color = 'transparent';
        if(val == this.state.page){
            color = this.props.theme['navbar_button_selected_color'];
        }
        return color;
    }

    get_navbar_line_margin_percentage(){
        var page = this.state.page
        if(page == '?'){
            return '80%'
        }
        else if(page == 'e'){
            return '55%'
        }
        else return '25%'
    }

    /* Get notification count for a specific page */
    get_notification_count(page){
        // return 35;
        
        var count = 0;
        switch(page){
            case '?':
                count = this.get_all_work_notification_items([]).length || 0;
                break;
            case 'e':
                count = this.get_all_explore_notification_items([]).length || 0;
                break;
            case 'w':
                count = this.get_all_wallet_notification_items([]).length || 0;
                break;
            default:
                count = 0;
        }
        return count;
    }

    get_all_work_notification_items(types){
        const notification_object = this.props.app_state.notification_object
        const mail = notification_object['mail'] == null ? [] : notification_object['mail']
        const message = notification_object['message'] == null ? [] : notification_object['message']
        const proposal = notification_object['proposal'] == null ? [] : notification_object['proposal']
        const job_application = notification_object['job_application'] == null ? [] : notification_object['job_application']
        const job_request = notification_object['job_request'] == null ? [] : notification_object['job_request']
        const job_application_response = notification_object['job_application_response'] == null ? [] : notification_object['job_application_response']
        const job_request_response = notification_object['job_request_response'] == null ? [] : notification_object['job_request_response']
        const contract = notification_object['contract'] == null ? [] : notification_object['contract']
        
        const work_id_types = [17/* 17(job object) */, 32/* 32(consensus_request) */, 21/* 21(nitro_object) */]
        const comment = (notification_object['comment'] || []).filter(function (event) {
            return (work_id_types.includes(parseInt(event['view']['id_type'])))
        });

        const follower_job = notification_object['follower_job'] || [];
        const call_request = notification_object['call_request'] || []
        const pre_purchase_request = notification_object['pre_purchase_request'] || []
        const direct_message = notification_object['direct_message'] || [];
        
        const all_events = mail.concat(message, proposal, job_application, job_request, job_application, job_application_response, job_request_response, contract, comment, follower_job, call_request, pre_purchase_request, direct_message)

        const me = this;
        const filtered_events = all_events.filter((event) => {
            return (types.includes(event['event_type']) || types.length == 0) && (parseInt(event['time']) >= me.props.app_state.last_notification_view_time['?'] / 1000) && (event['sender'] != this.props.app_state.user_account_id[event['e5']] && event['time'] > (Date.now()/1000) - (60*60*24*7*13))
        });

        return this.sortByAttributeDescending(filtered_events, 'time')
    }

    get_all_explore_notification_items(types){
        const notification_object = this.props.app_state.notification_object
        const bag = notification_object['bag'] == null ? [] : notification_object['bag']
        const bag_application_response = notification_object['bag_application_response'] == null ? [] : notification_object['bag_application_response']
        const storefront = notification_object['storefront'] == null ? [] : notification_object['storefront']

        const work_id_types = [18/* 18(post object) */, 19/* 19(audio_object) */, 20/* 20(video_object) */, 25/* 25(storefront_bag_object) */, 27/* 27(storefront-item) */, 36/* 36(type_channel_target) */]
        const comment = (notification_object['comment'] || []).filter(function (event) {
            return (work_id_types.includes(parseInt(event['view']['id_type'])))
        });

        const auctionbids = notification_object['auctionbids'] == null ? [] : notification_object['auctionbids']

        const follower_post = notification_object['follower_post'] || [];
        const follower_audio = notification_object['follower_audio'] || [];
        const follower_video = notification_object['follower_video'] || [];
        const follower_poll = notification_object['follower_poll'] || [];
        const follower_bag = notification_object['follower_bag'] || [];
        const promoted_post = notification_object['promoted_post'] || [];
        const comment_tag = notification_object['comment_tag'] || [];
        const post_tag = notification_object['post_tag'] || [];
        const storefront_purchase_request = notification_object['storefront_purchase_request'] || []
        const storefront_request_response = notification_object['storefront_request_response'] || []
        const shared_location = notification_object['shared_location'] || []
        
        const all_events = bag.concat(bag_application_response, storefront, auctionbids, comment, follower_post, follower_audio, follower_video, follower_poll, follower_bag, promoted_post, comment_tag, post_tag, storefront_purchase_request, storefront_request_response, shared_location)

        const me = this
        const filtered_events = all_events.filter((event) => {
            return (types.includes(event['event_type'])  || types.length == 0)  && (parseInt(event['time']) >= me.props.app_state.last_notification_view_time['e'] / 1000) && (event['sender'] != this.props.app_state.user_account_id[event['e5']] && event['time'] > (Date.now()/1000) - (60*60*24*7*13))
        });

        return this.sortByAttributeDescending(filtered_events, 'time')
    }

    get_all_wallet_notification_items(types){
        const notification_object = this.props.app_state.notification_object
        const token = notification_object['token'] == null ? [] : notification_object['token']
        const bill_request = notification_object['bill_request'] == null ? [] : notification_object['bill_request']
        const signature = notification_object['signature'] == null ? [] : notification_object['signature']
        const ether_coin_request = notification_object['ether_coin_request'] || []
        const ether_coin_receipt = notification_object['ether_coin_receipt'] || []
        const mempool_notification = notification_object['mempool_notification'] || []
        const quick_itransfer = notification_object['quick_itransfer'] || []
        
        const all_events = token.concat(bill_request, signature, ether_coin_request, ether_coin_receipt, mempool_notification, quick_itransfer)
        const me = this;
        const filtered_events = all_events.filter((event) => {
            return (types.includes(event['event_type']) || types.length == 0) && (parseInt(event['time']) >= me.props.app_state.last_notification_view_time['w'] / 1000) && (event['sender'] != this.props.app_state.user_account_id[event['e5']] && event['time'] > (Date.now()/1000) - (60*60*24*7*13))
        });

        return this.sortByAttributeDescending(filtered_events, 'time')
    }

    /* Render notification badge */
    render_notification_badge(count, size){
        if(!count || count === 0) return null;
        // if(this.props.app_state.opened_bottomsheets.length != 0) return;

        const icontype = this.props.screensize
        
        const badge_sizes = {'xs':'21px', 's':'21px', 'm':'23px', 'l':'23px', 'xl':'23px'}
        var badge_size = badge_sizes[icontype]
        
        const font_sizes = {'xs':'12px', 's':'12px', 'm':'13px', 'l':'13px', 'xl':'13px'}
        var font_size = font_sizes[icontype]

        const tops = {'xs':'3px', 's':'3px', 'm':'3px', 'l':'0px', 'xl':'0px'}
        var position_top = tops[icontype]

        // const rights = {'xs':'30px', 's':'30px', 'm':'50px', 'l':'-3px', 'xl':'-3px'}
        const rights = {'xs':'23%', 's':'23%', 'm':'24%', 'l':'-3px', 'xl':'-3px'}
        var position_right = rights[icontype]
        
        // Format count display (show 99+ for counts over 99)
        var display_count = count > 99 ? '99+' : count.toString();
        
        return(
            <div style={{
                position: 'absolute',
                top: position_top,
                right: position_right,
                backgroundColor: this.props.theme['tag_text_color'],
                color: this.props.theme['indexed_tag_background'],
                borderRadius: '9px',
                minWidth: badge_size,
                height: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: font_size,
                fontWeight: 'bold',
                fontFamily: this.props.app_state.font,
                padding: count > 9 ? '0px 3px 0px 3px' : '0px 6px 0px 6px',
                'box-shadow': '0px 0px 1px 2px '+this.props.theme['tag_text_color'],
                zIndex: 3
            }}>
                {display_count}
            </div>
        );
    }

    /* called when a bottom navbar item has been clicked */
    when_bottom_navbar_button_clicked(item){
        if(item == 's'){
            console.log('stack item clicked');
            this.open_view_stack_bottomsheet();
        }
        else {            
            if(this.state.page == item){
                this.props.show_view_notification_log_bottomsheet(item)
            }else{
                this.normal_bottom_navbar_item_click(item)
            }
        }
    }

    normal_bottom_navbar_item_click(item){
        this.navbar_change_time = Date.now()
        if(this.state.view_map == true){
            this.setState({view_map: false})
        }
        this.setState({page: item, is_showing_search_bar:false});
        setTimeout(() => {
            this.setState({should_push_objects_in_list_down: false})
        }, (500));

        var me = this;
        setTimeout(function() {
            me.update_scroll_position()
            me.props.set_focused_page_in_homepage(me.get_page_from_tag_group_item())
        }, (1 * 100));
    }

    get_page_from_tag_group_item(){
        var selected_page = ''
        if(this.state.page == '?'){
            const tag_group = this.state.work_page_tags_object
            selected_page = tag_group['i'].active
            if(selected_page == 'e') selected_page = this.props.app_state.loc['1196']/* 'jobs' */
        }
        else if(this.state.page == 'e'){
            const tag_group = this.state.explore_page_tags_object
            selected_page = tag_group['i'].active
        }
        else{
            //wallet
            const tag_group = this.state.wallet_page_tags_object
            selected_page = 'w'
            if(tag_group['i'].active == this.props.app_state.loc['1264ai']/* bills */){
                selected_page = this.props.app_state.loc['1264ai']/* bills */
            }
            else if(tag_group['i'].active == this.props.app_state.loc['1218']/* 'ends' */){
                selected_page = this.props.app_state.loc['1218']/* 'ends' */
            }
            else if(tag_group['i'].active == this.props.app_state.loc['1219']/* 'spends' */){
                selected_page = this.props.app_state.loc['1219']/* 'spends' */
            }
            else if(tag_group['i'].active == this.props.app_state.loc['1264bw']/* 'certificates' */){
                selected_page = this.props.app_state.loc['1264bw']/* 'certificates' */
            }
            else if(tag_group['i'].active == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
                selected_page = this.props.app_state.loc['1264bx']/* 'cross-exchanges' */
            }
        }
        return selected_page
    }

    render_navbar_button(icontype, text_padding, img, img_height, img_width, img_padding, title, tabs, notification_count){
        var navbar_button_text_color = this.props.theme['primary_navbar_text_color']
        var navbar_button_secondary_text = this.props.theme['secondary_navbar_text_color']
        if(icontype == 's' || icontype == 'xs'){
            return(
                <AnimatePresence initial={true}>
                    <motion.div key={title} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{position: 'relative'}}>
                        {this.render_notification_badge(notification_count, icontype)}
                        <div style={{height:'100%', width:'93%', 'padding':text_padding, 'text-align':'center', 'background-color':'transparent'}}>
                            <img alt="" src={img} style={{height:img_height,width:img_width, padding: img_padding}}/>

                            <p style={{'font-size': '12px','color': navbar_button_text_color,'margin': '0px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', 'text-shadow': '-1px -1px 2px '+this.props.theme['navbar_text_shadow_color'], 'text-align':'center'}}>{title}</p>

                            <p style={{'font-size': '8px','color': navbar_button_secondary_text,'margin': '0px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', 'font-weight': 'bold', 'text-align':'center'}} className="text-capitalize">{tabs}</p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            )
        }else{
            return(
                <AnimatePresence initial={true}>
                    <motion.div key={title} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{position: 'relative'}}>
                        {this.render_notification_badge(notification_count, icontype)}
                        <div className="row" style={{ width:'100%', 'padding':'7px 0px 0px 10px', 'border-radius': '0px 0px 0px 0px'}}>
                            <div className="col-3" style={{'padding':'0px 0px 10px 0px'}}>
                                <div style={{height:'7%', width:'100%'}}>
                                    <img alt="" src={img} style={{height:img_height,width:img_width, padding: img_padding}}/>
                                </div>
                            </div>
                            <div className="col" style={{'padding':'0px 0px 0px 10px'}}>
                                <div style={{height:'7%', width:'100%', 'padding':text_padding}}>
                                    <p style={{'font-size': '15px','color': navbar_button_text_color,'margin': '0px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', 'text-shadow': '-1px -1px 2px '+this.props.theme['navbar_text_shadow_color']}}>{title}</p> 
                                    <p style={{'font-size': '10px','color': navbar_button_secondary_text,'margin': '-5px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', 'font-weight': 'bold'}} className="text-capitalize">{tabs}</p>
                                </div>
                            </div>
                        </div> 
                    </motion.div>
                </AnimatePresence>
            )
        }
    }

    open_view_stack_bottomsheet(){
        this.props.open_stack_bottomsheet()
    }

    vibrate_device(){
        if ('vibrate' in navigator) {
            navigator.vibrate(45);
        }
    }










    /* render the top bar tags with the create object button */
    render_top_tag_bar(size, width_arg){
        var width = width_arg-10;
        if(size == 'l'){
            var w = width_arg
            if(w < 1100){
                width = width_arg - 130;
            }else{
                width = width_arg - 140;
            }
        } 
        if(size == 'xl') width = width_arg - 130;
        if(size == 's') width = width_arg

        const color = this.props.app_state.socket_online == true ? (this.props.app_state.is_device_online == true ? this.props.app_state.theme['online_dot_color'] : this.props.app_state.theme['offline_dot_color']) : this.props.app_state.theme['unset_dot_color'];

        const alpha = this.props.app_state.active_full_stack_snap_point == '705px' ? 0.5 : 1.0
        return(
            <div style={{'display': 'flex','flex-direction': 'row','margin':'0px 0px 0px 0px', width: width, opacity: alpha}}>
                <div style={{'padding': '0px 0px 0px 0px', width:width-60}}>
                    {this.render_tag_bar_group(this.get_tag_group_option(),'l')}
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height:36}}>
                    <div style={{ height: 4, width: 4, 'background-color': color, 'margin':'', 'border-radius': '3px' }}/>
                </div>
                <div style={{'padding': '0px 0px 0px 0px', width:55}}>
                    {this.render_e_plus_button()}
                </div>
            </div>
        );
    }

    set_page_refresh_feed_tapped_data(clone){
        this.setState({current_load_time: clone})
    }

    sort_event_count_into_tag_bar_notifications(){
        // const all_events = this.props.app_state.notification_object_events
        // const obj2 = this.populate_object()
        // const filter_for_all = (events, page_id) => {
        //     const current_pages_load_time = this.state.current_load_time[page_id] || ((Date.now()/1000) - 60*60*24*30)
        //     return events.filter(function (event) {
        //         return (parseInt(event.returnValues.p4) > current_pages_load_time)
        //     }).length
        // }
        // const filter_for_participated = (events, page_id, participated_objs) => {
        //     const current_pages_load_time = this.state.current_load_time[page_id] || ((Date.now()/1000) - 60*60*24*30)
        //     return events.filter(function (event) {
        //         const id = event['e5'] + ':' + event.returnValues.p1
        //         return ((parseInt(event.returnValues.p4) > current_pages_load_time) && participated_objs.includes(id))
        //     }).length
        // }
        // const filter_for_following = (events, page_id, following_objs) => {
        //     const current_pages_load_time = this.state.current_load_time[page_id] || ((Date.now()/1000) - 60*60*24*30)
        //     return events.filter(function (event) {
        //         const id = event['e5'] + ':' + event.returnValues.p3
        //         return ((parseInt(event.returnValues.p4) > current_pages_load_time) && following_objs.includes(id))
        //     }).length
        // }

        // //job
        // obj2[this.props.app_state.loc['1196']/* 'jobs' */][2][1/* all */] = filter_for_all(all_events['job'], this.props.app_state.loc['1196']/* 'jobs' */+this.props.app_state.loc['1202']/* 'all' */);
        
        // obj2[this.props.app_state.loc['1196']/* 'jobs' */][2][2/* participated */] = filter_for_participated(all_events['job'], this.props.app_state.loc['1196']/* 'jobs' */+this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.my_objects)
        
        // obj2[this.props.app_state.loc['1196']/* 'jobs' */][2][3/* following */] = filter_for_following(all_events['job'], this.props.app_state.loc['1196']/* 'jobs' */+this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.followed_accounts)
        
        // obj2[this.props.app_state.loc['1196']/* 'jobs' */][2][0/* root */] = obj2[this.props.app_state.loc['1196']/* 'jobs' */][2].slice(1).reduce((a, b) => a + b, 0);

        // //contract
        // obj2[this.props.app_state.loc['1197']/* 'contracts' */][2][1/* all */] = filter_for_all(all_events['contract'], this.props.app_state.loc['1197']/* 'contracts' */+this.props.app_state.loc['1202']/* 'all' */);

        // obj2[this.props.app_state.loc['1197']/* 'contracts' */][2][0/* root */] = obj2[this.props.app_state.loc['1197']/* 'contracts' */][2].slice(1).reduce((a, b) => a + b, 0);


        // //contractor
        // obj2[this.props.app_state.loc['1198']/* 'contractors' */][2][1/* all */] = filter_for_all(all_events['job'], this.props.app_state.loc['1198']/* 'contractors' */+this.props.app_state.loc['1202']/* 'all' */);
        
        // obj2[this.props.app_state.loc['1198']/* 'contractors' */][2][2/* following */] = filter_for_following(all_events['job'], this.props.app_state.loc['1198']/* 'contractors' */+this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.followed_accounts)

        // obj2[this.props.app_state.loc['1198']/* 'contractors' */][2][0/* root */] = obj2[this.props.app_state.loc['1198']/* 'contractors' */][2].slice(1).reduce((a, b) => a + b, 0);


        //proposal


        //subscriptions
    }

    populate_object(){
        //this.get_all_work_notification_items([]).length
        const obj = {}
        obj[this.props.app_state.loc['1196']/* 'jobs' */] = [
            ['xor','e',1], [
                this.props.app_state.loc['1196']/* 'jobs' */,
                this.props.app_state.loc['1202']/* 'all' */, 
                this.props.app_state.loc['1264at']/* 'participated ✍' */, 
                this.props.app_state.loc['1264ag']/* 'following' */, 
                this.props.app_state.loc['1264ah']/* 'tag-targeted' */, 
                this.props.app_state.loc['1205']/* 'applied' */,
                this.props.app_state.loc['1203']/* 'viewed' */,
                this.props.app_state.loc['1204']/* 'created' */, 
                this.props.app_state.loc['1222']/* 'pinned' */, 
                /* this.props.app_state.loc['1264c'] *//* 'job-notifications' */ 
            ], [this.get_all_work_notification_items(['follower_job', 'job_application_response','job_application']).length,0,0,
                this.get_all_work_notification_items(['follower_job']).length,
                0,0,
                this.get_all_work_notification_items(['job_application_response']).length,
                0,
                this.get_all_work_notification_items(['job_application']).length/* created */,
                0,0,0,0,0,0,0,0,0,0,0,
            ],
        ];
        obj[this.props.app_state.loc['1197']/* 'contracts' */] = [
            ['xor','e',1], [this.props.app_state.loc['1197']/* 'contracts' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1332e']/* 'main' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1206']/* 'entered' */, this.props.app_state.loc['1222']/* 'pinned' */, /* this.props.app_state.loc['1264d'] *//* 'contract-notifications' */], [this.get_all_work_notification_items(['pre_purchase_request', 'contract']).length,this.get_all_work_notification_items(['pre_purchase_request']).length,0,this.get_all_work_notification_items(['contract']).length,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1198']/* 'contractors' */] = [
            ['xor','e',1], [this.props.app_state.loc['1198']/* 'contractors' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned' */, /* this.props.app_state.loc['1264e'] *//* 'contractor-notifications' */], [this.get_all_work_notification_items(['job_request_response', 'job_request']).length,this.get_all_work_notification_items(['job_request_response']).length,0,0,0,this.get_all_work_notification_items(['job_request']).length,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1199']/* 'proposals' */] = [
            ['xor','e',1], [this.props.app_state.loc['1199']/* 'proposals' */, this.props.app_state.loc['1264aa']/* 'main-contract' */,this.props.app_state.loc['1211']/* 'my-proposals' */, this.props.app_state.loc['1203']/* 'viewed' */, this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */], [this.get_all_work_notification_items(['proposal']).length,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1200']/* 'subscriptions' */] = [
            ['xor','e',1], [this.props.app_state.loc['1200']/* 'subscriptions' */,this.props.app_state.loc['1202']/* 'all' */,this.props.app_state.loc['1207']/* 'paid' */, this.props.app_state.loc['1332f']/* 'history' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, this.props.app_state.loc['1264b']/* upcoming */], [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1201']/* 'mail' */] = [
            ['xor','e',1], [this.props.app_state.loc['1201']/* 'mail' */,this.props.app_state.loc['1208']/* 'received' */,this.props.app_state.loc['1209']/* 'sent' */, this.props.app_state.loc['1210']/* 'active' */ /* , this.props.app_state.loc['1264f'] *//* 'mail-notifications' */, this.props.app_state.loc['1264bo']/* 'direct-message 💬' */, this.props.app_state.loc['1593kn']/* 'calls ☎️' */], [this.get_all_work_notification_items(['mail','message','direct_message','call_request']).length,this.get_all_work_notification_items(['mail', 'message']).length,0,this.get_all_work_notification_items(['message']).length,this.get_all_work_notification_items(['direct_message']).length,this.get_all_work_notification_items(['call_request']).length,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1264s']/* 'nitro' */] = [
            ['xor','e',1], [this.props.app_state.loc['1264s']/* 'nitro' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1203']/* 'viewed' */, this.props.app_state.loc['1264t']/* 'bought' */, this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]



        //this.get_all_explore_notification_items([]).length
        obj[this.props.app_state.loc['1212']/* 'E5s' */] = [
            ['xor','',0], [this.props.app_state.loc['1212']/* 'E5s' */,this.props.app_state.loc['1220']/* 'info ℹ️' */,this.props.app_state.loc['1221']/* 'blockexplorer 🗺️' */], [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1213']/* 'posts' */] = [
            ['xor','',0], [this.props.app_state.loc['1213']/* 'posts' */,this.props.app_state.loc['1202']/* 'all ♾️' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following 👥' */, this.props.app_state.loc['1264ah']/* 'tag-targeted 🎯' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned 📌' */], [this.get_all_explore_notification_items(['follower_post']).length,0,0,this.get_all_explore_notification_items(['follower_post']).length,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1214']/* 'channels' */] = [
            ['xor','',0], [this.props.app_state.loc['1214']/* 'channels' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */], [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1215']/* 'storefront' */] = [
            ['xor','',0], [this.props.app_state.loc['1215']/* 'storefront' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264az']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, /* this.props.app_state.loc['1264g'] *//* 'storefront-notifications' */], [this.get_all_explore_notification_items(['storefront', 'auctionbids', 'storefront_purchase_request', 'storefront_request_response']).length,this.get_all_explore_notification_items(['storefront']).length,this.get_all_explore_notification_items(['storefront_request_response']).length,0,0,0,this.get_all_explore_notification_items(['auctionbids', 'storefront_purchase_request']).length,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1216']/* 'bags' */] = [
            ['xor','e',1], [this.props.app_state.loc['1216']/* 'bags' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */, this.props.app_state.loc['1264ae']/* 'my-responses' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */,/* this.props.app_state.loc['1264h'] *//* 'bag-notifications' */], [this.get_all_explore_notification_items(['bag', 'bag_application_response', 'follower_bag']).length,this.get_all_explore_notification_items(['bag']).length,this.get_all_explore_notification_items(['bag_application_response']).length,this.get_all_explore_notification_items(['follower_bag']).length,0,0,0,this.get_all_explore_notification_items(['bag']).length,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1264k']/* 'audioport' */] = [
            ['xor','',0], [this.props.app_state.loc['1264k']/* 'audioport' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */, this.props.app_state.loc['1264l']/* 'acquired' */, this.props.app_state.loc['1264m']/* 'playlists 💽' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned' */, this.props.app_state.loc['c311ct']/* 'hidden 🗑️' */], [this.get_all_explore_notification_items(['follower_audio']).length,0,0,this.get_all_explore_notification_items(['follower_audio']).length,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1264p']/* 'videoport' */] = [
            ['xor','',0], [this.props.app_state.loc['1264p']/* 'videoport' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264at']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */, this.props.app_state.loc['1264ah']/* 'tag-targeted' */, this.props.app_state.loc['1264l']/* 'acquired ✅' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned' */, this.props.app_state.loc['c311ct']/* 'hidden 🗑️' */], [this.get_all_explore_notification_items(['follower_video']).length,0,0,this.get_all_explore_notification_items(['follower_video']).length,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1264ao']/* 'polls' */] = [
            ['xor','',0], [this.props.app_state.loc['1264ao']/* 'polls' */,this.props.app_state.loc['1202']/* 'all' */, this.props.app_state.loc['1264bn']/* 'participated ✍' */, this.props.app_state.loc['1264ag']/* 'following' */,this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */,this.props.app_state.loc['1222']/* 'pinned' */], [this.get_all_explore_notification_items(['follower_poll']).length,0,0,this.get_all_explore_notification_items(['follower_poll']).length,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]




        //this.get_all_wallet_notification_items([]).length
        obj[this.props.app_state.loc['1264ai']/* bills */] = [
            ['xor','',0], [this.props.app_state.loc['1264ai']/* bills */, this.props.app_state.loc['1264ak']/* 'received' */, this.props.app_state.loc['1264am']/* 'sent' */, this.props.app_state.loc['1264an']/* 'reucrring' */,this.props.app_state.loc['1222']/* 'pinned' */, ], [this.get_all_wallet_notification_items(['bill_request']).length,this.get_all_wallet_notification_items(['bill_request']).length,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1218']/* 'ends' */] = [
            ['xor','',0], [this.props.app_state.loc['1218']/* 'ends' */, this.props.app_state.loc['1202']/* 'all ♾️' */, this.props.app_state.loc['1264ba']/* 'main ⚫' */, this.props.app_state.loc['1264bf']/* 'E-Tokens 📈' */, this.props.app_state.loc['1264t']/* 'bought 👩‍💻' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1219']/* 'spends' */] = [
            ['xor','',0], [this.props.app_state.loc['1219']/* 'spends' */, this.props.app_state.loc['1202']/* 'all ♾️' */, this.props.app_state.loc['1264bb']/* 'main ⚪' */, this.props.app_state.loc['1264t']/* 'bought 👩‍💻' */, this.props.app_state.loc['1264bc']/* 'hyper 🌟' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]
        obj[this.props.app_state.loc['1264bw']/* 'certificates' */] = [
            ['xor','',0], [this.props.app_state.loc['1264bw']/* 'certificates' */, this.props.app_state.loc['1202']/* 'all ♾️' */, this.props.app_state.loc['1264t']/* 'bought 👩‍💻' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]

        obj[this.props.app_state.loc['1264bx']/* 'cross-exchanges' */] = [
            ['xor','',0], [this.props.app_state.loc['1264bx']/* 'cross-exchanges' */, this.props.app_state.loc['1202']/* 'all ♾️' *//* , this.props.app_state.loc['1264by'] *//* 'interacted 👩‍💻' */, this.props.app_state.loc['1203']/* 'viewed' */,this.props.app_state.loc['1204']/* 'created' */, this.props.app_state.loc['1222']/* 'pinned' */, ], [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,]
        ]




        if(this.state.page == '?'){
            obj['e'] = [
                ['or','',0], ['e','e.'+this.props.app_state.loc['1196']/* 'e.jobs' */,'e.'+this.props.app_state.loc['1197']/* 'e.contracts' */,'e.'+this.props.app_state.loc['1198']/* 'e.contractors' */, 'e.'+this.props.app_state.loc['1199']/* 'e.proposals' */, 'e.'+this.props.app_state.loc['1264s']/* 'e.nitro' */,'e.'+this.props.app_state.loc['1200']/* 'e.subscriptions' */, 'e.'+this.props.app_state.loc['1201']/* 'e.mail' */], [0,this.get_all_work_notification_items(['follower_job', 'job_application_response','job_application']).length,this.get_all_work_notification_items(['pre_purchase_request', 'contract']).length,this.get_all_work_notification_items(['job_request_response', 'job_request']).length,this.get_all_work_notification_items(['proposal']).length,0,0,this.get_all_work_notification_items(['mail','message','direct_message','call_request']).length,0,0,0,0,0,0,0,0,]
            ]
        }
        else if(this.state.page == 'e'){
            obj['e'] = [
                ['or','',0], ['e','e.'+this.props.app_state.loc['1212']/* 'e.E5s' */,'e.'+this.props.app_state.loc['1213']/* 'e.posts' */,'e.'+this.props.app_state.loc['1214']/* 'e.channels' */, 'e.'+this.props.app_state.loc['1264ao']/* 'polls' */, 'e.'+this.props.app_state.loc['1215']/* 'e.storefront' */, 'e.'+this.props.app_state.loc['1216']/* 'e.bags' */, 'e.'+this.props.app_state.loc['1264k']/* 'e.audioport' */, 'e.'+this.props.app_state.loc['1264p']/* 'videoport' */], [0,0,this.get_all_explore_notification_items(['follower_post']).length,0,this.get_all_explore_notification_items(['follower_poll']).length,this.get_all_explore_notification_items(['storefront', 'auctionbids', 'storefront_purchase_request', 'storefront_request_response']).length,this.get_all_explore_notification_items(['bag', 'bag_application_response', 'follower_bag']).length,this.get_all_explore_notification_items(['follower_audio']).length,this.get_all_explore_notification_items(['follower_video']).length,0,0,0,0,0,0,0,0,]
            ]
        }
        else if(this.state.page == 'w'){
            obj['e'] = [
                ['xor','',0], ['e',this.props.app_state.loc['1264j']/* 'coins 🪙' */,this.props.app_state.loc['1217']/* 'ethers ⚗️' */, 'e.'+this.props.app_state.loc['1218']/* 'ends ☝️' */, 'e.'+this.props.app_state.loc['1219']/* 'spends 🫰' */,'e.'+this.props.app_state.loc['1264ai']/* 'bills' */, this.props.app_state.loc['1593gf']/* 'iTransfer 💳' */, /* this.props.app_state.loc['1264i'] */ /* 'wallet-notifications' */], [0,0,0,0,0,0,0,this.get_all_wallet_notification_items(['bill_request']).length,0,0,0,0,0,0,0,0,0,0,]
            ]
        }

        return obj
    }


    /* renders the e plus button and sets its opacity */
    render_e_plus_button(){
      var button_target = this.get_e_plus_button_mapping();
      var alpha = 1.0;
      if(button_target == '' || button_target == 'e'){
        alpha = 0.2;
      }
      return(
        <div className="text-end" onClick={()=> this.when_e_button_tapped()}>
            {this.render_detail_item('17', {'src':this.props.theme['add_icon'], 'style': { height:36, width:'auto', opacity:alpha }})}
        </div>
      )
    }

    /* gets the tag object id for creating new objects associated with the tag option active in the top bar */
    get_e_plus_button_mapping(){
      if(this.state.page == '?'){
        var selected_item = this.state.work_page_tags_object['i'].active
        var data = {'jobs':'0','contracts':'1','subscriptions':'3','contractors':'9', 'mail':'5', 'nitro':'12'};
        data[this.props.app_state.loc['1196']/* jobs */] = '0'
        data[this.props.app_state.loc['1197']/* contracts */] = '1'
        data[this.props.app_state.loc['1200']/* subscriptions */] = '3'
        data[this.props.app_state.loc['1198']/* contractors */] = '9'
        data[this.props.app_state.loc['1201']/* mail */] = '5'
        data[this.props.app_state.loc['1264s']/* 'nitro' */] = '12'
        if(selected_item == 'e') return 'e'
        if(data[selected_item] == null) return ''
        if(this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active) == this.props.app_state.loc['1593kn']/* 'calls ☎️' */) return ''
        return data[selected_item];
      }
      else if(this.state.page == 'e'){
        var selected_item = this.state.explore_page_tags_object['i'].active
        if(selected_item == this.props.app_state.loc['1216']/* 'bags' */){
            return 'bags'
        }
        var data = {'storefront':'4','posts':'6','channels':'7', 'audioport':'10', 'videoport':'11', 'polls':'13'};
        data[this.props.app_state.loc['1215']/* storefront */] = '4'
        data[this.props.app_state.loc['1213']/* posts */] = '6'
        data[this.props.app_state.loc['1214']/* channels */] = '7'
        data[this.props.app_state.loc['1264k']/* audioport */] = '10'
        data[this.props.app_state.loc['1264p']/* 'videoport' */] = '11'
        data[this.props.app_state.loc['1264ao']/* 'polls' */] = '13'
        if(selected_item == 'e') return 'e'
        if(data[selected_item] == null) return ''
        return data[selected_item];
      }
      else{
        var selected_item = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)
        if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1264ai']/* bills */){
            return 'bills';
        }
        else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1218']/* 'ends' */ || this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1219']/* 'spends' */){
            return '8';
        }
        else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1264bw']/* 'certificates' */){
            if(this.props.app_state.selected_e5 == 'E25') return ''
            else return '14'
        }
        else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
            if(this.props.app_state.selected_e5 == 'E25') return ''
            else return '15'
        }
        else if(selected_item == this.props.app_state.loc['1593gf']/* 'iTransfer 💳' */){
            return 'iTransfer'
        }

        var data = {'ends ☝️':'8','spends 🫰':'8'};
        data[this.props.app_state.loc['1218']/* ends ☝️ */] = '8'
        data[this.props.app_state.loc['1219']/* spends 🫰 */] = '8'
        if(data[selected_item] == null) return ''
        return data[selected_item];
      }
    }

    /* gets the option of tags to use depending on the bottom navbar button clicked */
    get_tag_group_option(){
        if(this.state.page == 'm'){
            return this.state.map_page_tags_object
        }
        if(this.state.page == '?'){
            return this.state.work_page_tags_object
        }
        else if(this.state.page == 'e'){
            return this.state.explore_page_tags_object
        }
        else{
            return this.state.wallet_page_tags_object
        }
    }

    get_selected_item(object, option){
        var selected_item = object[option][2][0]
        var picked_item = object[option][1][selected_item];
        return picked_item
    }

    /* called when the eplus letter is clicked on the main page */
    when_e_plus_letter_clicked(){
      var button_target = this.get_e_plus_button_mapping();
      if(button_target != '' && button_target != 'e'){
        if(button_target == 'bills'){
            this.props.show_view_contextual_transfer_bottomsheet('bills')
        }
        else if(button_target == 'iTransfer'){
            this.props.show_view_contextual_transfer_bottomsheet('')
        }
        else if(button_target == 'bags'){
            this.props.show_new_bag_bottomsheet(this.props.app_state.selected_e5)
        }
        else{
            if(button_target == '5' && this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active) == this.props.app_state.loc['1264bo']/* 'direct-message 💬' */){
                if(!this.props.app_state.has_wallet_been_set){
                    this.props.notify(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
                }else {
                    this.props.show_dialog_bottomsheet({}, 'new_direct_message_chat')
                }
            }
            else{
                this.props.open_new_object(button_target);
            }
        }
      }
      else if(button_target == 'e'){
        this.render_top_notification(this.props.app_state.loc['1264bg']/* Try tapping a tag on the left first. */, 2300)
      }
    }

    when_e_button_tapped = () => {
        if(this.props.app_state.active_full_stack_snap_point == '705px'){
            this.props.close_snap_point_if_opened()
            return;
        }
        if(this.state.view_map == true){
            this.setState({view_map: false})
        }
        this.when_e_plus_letter_clicked()
        // let me = this;
        // if(Date.now() - this.last_all_click_time < 200){
        //     //double tap
        //     // me.open_search_filter_section()
        //     // if(this.is_page_valid()) me.setState({search_visible: !me.state.search_visible})
        //     clearTimeout(this.all_timeout);
        // }else{
        //     this.all_timeout = setTimeout(function() {
        //         clearTimeout(this.all_timeout);
        //         // single tap
        //         me.when_e_plus_letter_clicked()
        //     }, 200);
        // }
        // this.last_all_click_time = Date.now();
    }

    get_selected_tag_name(){
        var selected_item = ''
        if(this.state.page == 'm'){
            selected_item = this.get_selected_item(this.state.map_page_tags_object, this.state.map_page_tags_object['i'].active)
        }
        else if(this.state.page == '?'){
            selected_item = this.get_selected_item(this.state.work_page_tags_object,this.state.work_page_tags_object['i'].active)
        }
        else if(this.state.page == 'e'){
            selected_item = this.get_selected_item(this.state.explore_page_tags_object,this.state.explore_page_tags_object['i'].active)
        }
        else{
            selected_item = this.get_selected_item(this.state.wallet_page_tags_object,this.state.wallet_page_tags_object['i'].active)
        }
        return selected_item 
    }







    open_search_filter_section(){
        this.open_filter_section_bottomsheet()
        var me = this;
        setTimeout(function() {
            me.set_filter_section_data()
        }, (1 * 500));
        
    }

    set_filter_section_data(){
        var id = this.get_page_id() 
        var typed_searched_word = this.state.page_search_data[id]
        if(typed_searched_word == null) typed_searched_word = ''
        
        var added_tags = this.state.tags_search_data[id]
        if(added_tags == null) added_tags = []
        
        this.filter_section_page.current?.set_data(typed_searched_word, added_tags)
    }

    render_filter_section_bottomsheet(){
        if(this.state.filter_section_bottomsheet2 != true) return;
        var background_color = this.props.theme['send_receive_ether_background_color'];
        var size = this.props.screensize
        var os = getOS()
        var id = this.get_page_id()
        return this.renderBottomSheet(
            <FilterSection ref={this.filter_section_page} app_state={this.props.app_state} size={size} height={this.props.height} theme={this.props.theme} notify={this.props.notify.bind(this)} when_search_button_tapped={this.when_search_button_tapped.bind(this)} when_add_tags_button_tapped={this.when_add_tags_button_tapped.bind(this)} reset_scroll_height={this.reset_scroll_height.bind(this)} />,
            this.state.filter_section_bottomsheet,
            this.open_filter_section_bottomsheet,
            410
        )
        // if(os == 'iOS'){
        //     return(
        //         <Sheet isOpen={this.state.filter_section_bottomsheet} onClose={this.open_filter_section_bottomsheet.bind(this)} detent="content-height" disableScrollLocking={true}>
        //             <Sheet.Container>
        //                 {/* <Sheet.Header>
        //                     <div style={{'height':20, 'background-color':background_color,  'display': 'block', 'margin-left': 'auto', 'border-radius': '8px 8px 0px 0px', 'margin-right': 'auto', 'padding':'11px 0px 0px '+((this.props.width / 2) - 50)+'px'}} onClick={()=> this.open_filter_section_bottomsheet()}>
        //                         <div style={{height:5, width: 100, 'background-color':this.props.theme['bar_color'], 'border-radius': '2px', 'margin':'0px 0px 0px 0px'}}/>
        //                     </div>
        //                 </Sheet.Header> */}
        //                 <Sheet.Content>
        //                     <div style={{ height: 410, 'background-color': background_color, 'border-style': 'solid', 'border-color': 'transparent', 'border-radius': '1px 1px 0px 0px', 'border-width': '0px', 'box-shadow': '0px 0px 0px 0px '+this.props.theme['send_receive_ether_overlay_shadow'],'margin': '0px 0px 0px 0px', 'overflow-y':'auto'}}>
        //                         <FilterSection ref={this.filter_section_page} app_state={this.props.app_state} size={size} height={this.props.height} theme={this.props.theme} notify={this.props.notify.bind(this)} when_search_button_tapped={this.when_search_button_tapped.bind(this)} when_add_tags_button_tapped={this.when_add_tags_button_tapped.bind(this)} reset_scroll_height={this.reset_scroll_height.bind(this)}/>
        //                     </div>
        //                 </Sheet.Content>
        //                 {this.render_ios_page_toast_container()}
        //             </Sheet.Container>
        //             <Sheet.Backdrop onTap={()=> this.open_filter_section_bottomsheet()}/>
        //         </Sheet>
        //     )
        // }
        // return(
        // <SwipeableBottomSheet  overflowHeight={0} marginTop={0} onChange={this.open_filter_section_bottomsheet.bind(this)} open={this.state.filter_section_bottomsheet} style={{'z-index':'5'}} bodyStyle={{'background-color': 'transparent'}} overlayStyle={{'background-color': this.props.theme['send_receive_ether_overlay_background'],'box-shadow': '0px 0px 0px 0px '+this.props.theme['send_receive_ether_overlay_shadow']}}>
        //     <div style={{ height: 410, 'background-color': background_color, 'border-style': 'solid', 'border-color': this.props.theme['send_receive_ether_overlay_background'], 'border-radius': '1px 1px 0px 0px', 'border-width': '0px', 'box-shadow': '0px 0px 2px 1px '+this.props.theme['send_receive_ether_overlay_shadow'],'margin': '0px 0px 0px 0px', 'overflow-y':'auto'}}>
        //         <FilterSection ref={this.filter_section_page} app_state={this.props.app_state} size={size} height={this.props.height} theme={this.props.theme} notify={this.props.notify.bind(this)} when_search_button_tapped={this.when_search_button_tapped.bind(this)} when_add_tags_button_tapped={this.when_add_tags_button_tapped.bind(this)} reset_scroll_height={this.reset_scroll_height.bind(this)} />
        //     </div>
        // </SwipeableBottomSheet>
        // )
    }

    open_filter_section_bottomsheet(){
        this.props.when_bottomsheet_opened_or_closed('open_filter_section_bottomsheet')
        if(this.state.filter_section_bottomsheet == true){
            //closing
            this.setState({filter_section_bottomsheet: !this.state.filter_section_bottomsheet});
            var me = this;
            setTimeout(function() {
                me.setState({filter_section_bottomsheet2: false});
            }, (1 * 1000));
        }else{
            //opening
            this.setState({filter_section_bottomsheet2: true});
            var me = this;
            setTimeout(function() {
                if(me.state != null){
                me.setState({filter_section_bottomsheet: !me.state.filter_section_bottomsheet});
                }
            }, (1 * 200));
        }
    }

    when_search_button_tapped(entered_text){
        var id = this.get_page_id()
        var clone = structuredClone(this.state.page_search_data)
        clone[id] = entered_text;
        this.setState({page_search_data: clone})
        var me = this;
        setTimeout(function() {
            me.reset_scroll_height()
            me.get_searched_data()
        }, (1 * 100));
    }

    when_add_tags_button_tapped(tag_obj){
        var id = this.get_page_id()
        var clone = structuredClone(this.state.tags_search_data)
        clone[id] = tag_obj
        this.setState({tags_search_data: clone})
        var me = this;
        setTimeout(function() {
            me.reset_scroll_height()
            me.get_searched_data()
        }, (1 * 100));
    }

    get_page_id(){
        var id = ''
        if(this.state.page == 'm'){
            var selected_item = this.get_selected_item(this.state.map_page_tags_object, this.state.map_page_tags_object['i'].active)
            id = '?'+this.state.map_page_tags_object['i'].active + selected_item
        }
        else if(this.state.page == '?'){
            var selected_item = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)
            id = '?'+this.state.work_page_tags_object['i'].active + selected_item
        }
        else if(this.state.page == 'e'){
            var selected_item = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)
            id = 'e'+this.state.explore_page_tags_object['i'].active + selected_item
        }
        else{
            //wallet
            var selected_item = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)
            id = 'w'+this.state.wallet_page_tags_object['i'].active + selected_item
        }

        return id
    }

    get_page_active_section_data(){
        const page = this.state.page
        if(page == '?'){
            return { active: this.state.work_page_tags_object['i'].active, page }
        }
        else if(page == 'e'){
            return { active: this.state.explore_page_tags_object['i'].active, page }
        }
        else{
            //wallet
            return { active: this.state.wallet_page_tags_object['i'].active, page }
        }
    }

    reset_scroll_height(){
        var id = this.get_page_id()
        var typed_searched_word = this.state.page_search_data[id]
        if(typed_searched_word == null) typed_searched_word = ''
        
        var added_tags = this.state.tags_search_data[id]
        if(added_tags == null) added_tags = []

        if(typed_searched_word == '' && added_tags.length == 0){
            var me = this;
            setTimeout(function() {
                me.update_scroll_position()
            }, (1 * 100));
        }
    }

    async get_searched_data(){
        var id = this.get_page_id()
        var posts_to_load = []
        var searched_data = this.state.page_search_data[id] || ''
        var searched_tags = this.state.tags_search_data[id] || []
        var searched_accounts = []
        
        if(searched_tags != null){
            posts_to_load = posts_to_load.concat(searched_tags)
        }
        var contained_words_in_string = (searched_data.match(/(["'])(.*?)\1/g) || []).map(s => s.slice(1, -1));
        contained_words_in_string.forEach(async word => {
            var trimmed_word = word.trim().toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
            if(!trimmed_word.includes(' ') && trimmed_word.length > 3){
                const e5_id = await this.get_alias_account_if_any(trimmed_word)
                if(e5_id != null){
                    if(!searched_accounts.includes(e5_id)){
                        searched_accounts.push(e5_id)
                    }
                }else{
                    if(!posts_to_load.includes(trimmed_word)){
                        posts_to_load.push(trimmed_word);
                    }
                }
            }
        });
        var the_other_words = searched_data.replace(/[^a-zA-Z0-9 ]/g, ' ').split(' ')
        the_other_words.forEach(async word => {
            var trimmed_word = word.trim().toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
            if(trimmed_word.length > 3){
                const e5_id = await this.get_alias_account_if_any(trimmed_word)
                if(e5_id != null){
                    if(!searched_accounts.includes(e5_id)){
                        searched_accounts.push(e5_id)
                    }
                }else{
                    if(!posts_to_load.includes(trimmed_word)){
                        posts_to_load.push(trimmed_word);
                    }
                }
            }
        });
        
        await this.props.fetch_objects_to_load_from_searched_tags(posts_to_load, this.get_selected_page(), searched_data, searched_accounts)
    }

    get_selected_page(){
        var selected_page = ''
        if(this.state.page == 'm'){
            selected_page = this.state.map_page_tags_object['i'].active
        }
        else if(this.state.page == '?'){
            selected_page = this.state.work_page_tags_object['i'].active
            if(selected_page == 'e') selected_page = this.props.app_state.loc['1196']/* 'jobs' */
        }
        else if(this.state.page == 'e'){
            selected_page = this.state.explore_page_tags_object['i'].active
        }
        else{
            //wallet
            selected_page = 'w'
            if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1264ai']/* bills */){
                selected_page = this.props.app_state.loc['1264ai']/* bills */
            }
            else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1218']/* 'ends' */){
                selected_page = this.props.app_state.loc['1218']/* 'ends' */
            }
            else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1219']/* 'spends' */){
                selected_page = this.props.app_state.loc['1219']/* 'spends' */
            }
            else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1264bw']/* 'certificates' */){
                selected_page = this.props.app_state.loc['1264bw']/* 'certificates' */
            }
            else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
                selected_page = this.props.app_state.loc['1264bx']/* 'cross-exchanges' */
            }
        }
        return selected_page;
    }

    async get_alias_account_if_any(alias){
        await this.props.get_account_id_from_alias(alias, true)
        var e5s = this.props.app_state.e5s['data']
        for (let i = 0; i < e5s.length; i++) {
            var e5 = e5s[i]
            if(this.props.app_state.alias_owners[e5] != null){
                var id = this.props.app_state.alias_owners[e5][alias]
                if(id != null && !isNaN(id)){
                    return e5+':'+id;
                }
            }
        }
    }





    render_post_preview_bottomsheet(){
        if(this.state.post_preview_bottomsheet2 != true) return;
        var background_color = this.props.theme['send_receive_ether_background_color'];
        var size = this.props.screensize
        var os = getOS()
        return this.renderBottomSheet(
            this.render_post_preview_element(),
            this.state.post_preview_bottomsheet,
            this.open_post_preview_bottomsheet,
            this.props.height-60
        )
        // if(os == 'iOS'){
        //     return(
        //         <Sheet isOpen={this.state.post_preview_bottomsheet} onClose={this.open_post_preview_bottomsheet.bind(this)} detent="content-height" disableDrag={true}>
        //             <Sheet.Container>
        //                 <Sheet.Content>
        //                     {this.render_post_preview_element()}
        //                 </Sheet.Content>
        //                 {this.render_ios_page_toast_container()}
        //             </Sheet.Container>
        //             <Sheet.Backdrop onTap={()=> this.open_post_preview_bottomsheet()}/>
        //         </Sheet>
        //     )
        // }
        // return(
        // <SwipeableBottomSheet  overflowHeight={0} marginTop={0} onChange={this.open_post_preview_bottomsheet.bind(this)} open={this.state.post_preview_bottomsheet} style={{'z-index':'5'}} bodyStyle={{'background-color': 'transparent'}} overlayStyle={{'background-color': this.props.theme['send_receive_ether_overlay_background'],'box-shadow': '0px 0px 0px 0px '+this.props.theme['send_receive_ether_overlay_shadow']}}>
        //     {this.render_post_preview_element()}
        // </SwipeableBottomSheet>
        // )
    }

    render_post_preview_element(){
        var background_color = this.props.theme['send_receive_ether_background_color'];
        var size = this.props.screensize
        return(
            <div /* style={{ height: this.props.height-60, 'background-color': background_color, 'border-style': 'solid', 'border-color': this.props.theme['send_receive_ether_overlay_background'], 'border-radius': '1px 1px 0px 0px', 'border-width': '0px', 'box-shadow': '0px 0px 0px 0px '+this.props.theme['send_receive_ether_overlay_shadow'],'margin': '0px 0px 0px 0px', 'overflow-y':'auto', backgroundImage: `${this.props.linear_gradient_text(background_color)}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover',}} */>
                <PostPreview ref={this.post_preview_page} app_state={this.props.app_state} size={size} height={this.props.height} theme={this.props.theme} notify={this.props.notify.bind(this)} when_post_preview_subscription_tapped={this.when_post_preview_subscription_tapped.bind(this)} pin_post={this.pin_post.bind(this)} pin_channel={this.pin_channel.bind(this)}  pin_audio={this.pin_audio.bind(this)} pin_video={this.pin_video.bind(this)}/>
            </div>
        )
    }

    open_post_preview_bottomsheet(){
        this.props.when_bottomsheet_opened_or_closed('open_post_preview_bottomsheet')
        if(this.state.post_preview_bottomsheet == true){
            //closing
            this.setState({post_preview_bottomsheet: !this.state.post_preview_bottomsheet});
            var me = this;
            setTimeout(function() {
                me.setState({post_preview_bottomsheet2: false});
            }, (1 * 1000));
        }else{
            //opening
            this.setState({post_preview_bottomsheet2: true});
            var me = this;
            setTimeout(function() {
                if(me.state != null){
                me.setState({post_preview_bottomsheet: !me.state.post_preview_bottomsheet});
                }
            }, (1 * 200));
        }
    }

    open_post_preview_section(post, type){
        this.open_post_preview_bottomsheet()

        var me = this;
        setTimeout(function() {
            if(me.post_preview_page.current != null){
                me.post_preview_page.current?.set_post(post, type) 
            }
        }, (1 * 500));
    }

    when_post_preview_subscription_tapped(subscription, post, type){
        // this.props.show_pay_subscription_bottomsheet(subscription)
        this.props.show_dialog_bottomsheet({'object':subscription, 'post':post, 'type':type}, 'quick_pay_for_subscription')
    }









    render_nsfw_preview_bottomsheet(){
        if(this.state.post_nsfw_bottomsheet2 != true) return;
        var background_color = this.props.theme['send_receive_ether_background_color'];
        var size = this.props.screensize
        var os = getOS()
        return this.renderBottomSheet(
            <NsfwPage ref={this.post_nsfw_page} app_state={this.props.app_state} size={size} height={this.props.height} theme={this.props.theme} notify={this.props.notify.bind(this)} when_warning_ignored={this.when_warning_ignored.bind(this)}/>,
            this.state.post_nsfw_bottomsheet,
            this.open_post_nsfw_bottomsheet,
            370
        )
        // if(os == 'iOS'){
        //     return(
        //         <Sheet isOpen={this.state.post_nsfw_bottomsheet} onClose={this.open_post_nsfw_bottomsheet.bind(this)} detent="content-height">
        //             <Sheet.Container>
        //                 {/* <Sheet.Header>
        //                     <div style={{'height':20, 'background-color':background_color,  'display': 'block', 'margin-left': 'auto', 'border-radius': '8px 8px 0px 0px', 'margin-right': 'auto', 'padding':'11px 0px 0px '+((this.props.width / 2) - 50)+'px'}} onClick={()=> this.open_post_nsfw_bottomsheet()}>
        //                         <div style={{height:5, width: 100, 'background-color':this.props.theme['bar_color'], 'border-radius': '2px', 'margin':'0px 0px 0px 0px'}}/>
        //                     </div>
        //                 </Sheet.Header> */}
        //                 <Sheet.Content>
        //                     <div style={{ height: 370, 'background-color': background_color, 'border-style': 'solid', 'border-color': this.props.theme['send_receive_ether_overlay_background'], 'border-radius': '1px 1px 0px 0px', 'border-width': '0px', 'box-shadow': '0px 0px 0px 0px '+this.props.theme['send_receive_ether_overlay_shadow'],'margin': '0px 0px 0px 0px', 'overflow-y':'auto', backgroundImage: `${this.props.linear_gradient_text(background_color)}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover',}}>
        //                         <NsfwPage ref={this.post_nsfw_page} app_state={this.props.app_state} size={size} height={this.props.height} theme={this.props.theme} notify={this.props.notify.bind(this)} when_warning_ignored={this.when_warning_ignored.bind(this)}/>
        //                     </div>
        //                 </Sheet.Content>
        //                 {this.render_ios_page_toast_container()}
        //             </Sheet.Container>
        //             <Sheet.Backdrop onTap={()=> this.open_post_nsfw_bottomsheet()}/>
        //         </Sheet>
        //     )
        // }
        // return(
        // <SwipeableBottomSheet overflowHeight={0} marginTop={0} onChange={this.open_post_nsfw_bottomsheet.bind(this)} open={this.state.post_nsfw_bottomsheet} style={{'z-index':'5'}} bodyStyle={{'background-color': 'transparent'}} overlayStyle={{'background-color': this.props.theme['send_receive_ether_overlay_background'],'box-shadow': '0px 0px 0px 0px '+this.props.theme['send_receive_ether_overlay_shadow']}}>
        //     <div style={{ height: 370, 'background-color': background_color, 'border-style': 'solid', 'border-color': this.props.theme['send_receive_ether_overlay_background'], 'border-radius': '1px 1px 0px 0px', 'border-width': '0px', 'box-shadow': '0px 0px 2px 1px '+this.props.theme['send_receive_ether_overlay_shadow'],'margin': '0px 0px 0px 0px', 'overflow-y':'auto', backgroundImage: `${this.props.linear_gradient_text(background_color)},url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover',}}>
        //         <NsfwPage ref={this.post_nsfw_page} app_state={this.props.app_state} size={size} height={this.props.height} theme={this.props.theme} notify={this.props.notify.bind(this)} when_warning_ignored={this.when_warning_ignored.bind(this)}/>
        //     </div>
        // </SwipeableBottomSheet>
        // )
    }

    open_post_nsfw_bottomsheet(){
        this.props.when_bottomsheet_opened_or_closed('open_post_nsfw_bottomsheet')
        if(this.state.post_nsfw_bottomsheet == true){
            //closing
            this.setState({post_nsfw_bottomsheet: !this.state.post_nsfw_bottomsheet});
            var me = this;
            setTimeout(function() {
                me.setState({post_nsfw_bottomsheet2: false});
            }, (1 * 1000));
        }else{
            //opening
            this.setState({post_nsfw_bottomsheet2: true});
            var me = this;
            setTimeout(function() {
                if(me.state != null){
                    me.setState({post_nsfw_bottomsheet: !me.state.post_nsfw_bottomsheet});
                }
            }, (1 * 200));
        }
    }

    open_post_nsfw_section(index, id, e5, object, post_type, ignore_set_details_data){
        this.open_post_nsfw_bottomsheet()

        var me = this;
        setTimeout(function() {
            if(me.post_nsfw_page.current != null){
                me.post_nsfw_page.current?.set_data(index, id, e5, object, post_type, ignore_set_details_data) 
            }
        }, (1 * 500));  
        
    }

    when_warning_ignored(index, id, e5, object, type, ignore_set_details_data){
        this.open_post_nsfw_bottomsheet()
        if(type == 'post'){
            this.open_post(index, id, e5, object, ignore_set_details_data)
        }
        else if(type == 'video'){
            this.open_video(index, id, e5, object, ignore_set_details_data)
        }
        
    }







    render_tag_bar_group(option, size){
        return(
            <div>
                <Tags font={this.props.app_state.font} page_tags_object={option} tag_size={size} when_tags_updated={this.when_tags_updated.bind(this)} theme={this.props.theme} app_state={this.props.app_state} badge_data={this.populate_object()} 
                />
            </div>
        )
    }

    async when_tags_updated(tag_group, clicked_tag_name, is_selecting_same_tag){
        if(this.props.app_state.active_full_stack_snap_point == '705px'){
            this.props.close_snap_point_if_opened()
            return;
        }
        if(clicked_tag_name == 'e' && this.props.app_state.has_wallet_been_set == true){
            const new_val = !this.state.view_map
            this.setState({view_map: new_val})
        }else{
            this.setState({view_map: false})
        }
        this.navbar_change_time = Date.now()
        var selected_page = ''
        if(this.state.page == 'm'){
            this.work_list_section.current?.reset_initial_load_done_value()
            this.setState({map_page_tags_object: tag_group})
            selected_page = tag_group['i'].active
        }else
        if(this.state.page == '?'){
            this.work_list_section.current?.reset_initial_load_done_value()
            this.setState({work_page_tags_object: tag_group})
            selected_page = tag_group['i'].active
            if(selected_page == 'e') selected_page = this.props.app_state.loc['1196']/* 'jobs' */
        }
        else if(this.state.page == 'e'){
            this.explore_list_section.current?.reset_initial_load_done_value()
            this.setState({explore_page_tags_object: tag_group})
            selected_page = tag_group['i'].active
        }
        else{
            //wallet
            this.explore_list_section.current?.reset_initial_load_done_value()
            this.setState({wallet_page_tags_object: tag_group})
            selected_page = 'w'
            if(tag_group['i'].active == this.props.app_state.loc['1264ai']/* bills */){
                selected_page = this.props.app_state.loc['1264ai']/* bills */
            }
            else if(tag_group['i'].active == this.props.app_state.loc['1218']/* 'ends' */){
                selected_page = this.props.app_state.loc['1218']/* 'ends' */
            }
            else if(tag_group['i'].active == this.props.app_state.loc['1219']/* 'spends' */){
                selected_page = this.props.app_state.loc['1219']/* 'spends' */
            }
            else if(tag_group['i'].active == this.props.app_state.loc['1264bw']/* 'certificates' */){
                selected_page = this.props.app_state.loc['1264bw']/* 'certificates' */
            }
            else if(tag_group['i'].active == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
                selected_page = this.props.app_state.loc['1264bx']/* 'cross-exchanges' */
            }
            
        }
        this.props.set_focused_page_in_homepage(selected_page)
        var id = this.get_page_id()
        
        if(is_selecting_same_tag == true && clicked_tag_name != 'e' && clicked_tag_name != this.props.app_state.loc['1264j']/* 'coins 🪙' */ && clicked_tag_name != this.props.app_state.loc['1217']/* 'ethers ⚗️' */ && selected_page != this.props.app_state.loc['1212']/* 'E5s' */ && clicked_tag_name != this.props.app_state.loc['1593gf']/* 'iTransfer 💳' */ && clicked_tag_name != this.props.app_state.loc['1264bo']/* 'direct-message 💬' */ && clicked_tag_name != this.props.app_state.loc['1593kn']/* 'calls ☎️' */ && clicked_tag_name != this.props.app_state.loc['1593x']/* 'Watch 👁️' */ && clicked_tag_name != this.props.app_state.loc['1264bp']/* 'indexed-data 🔎' */){
            this.props.show_dialog_bottomsheet({'id':id, 'selected_page':selected_page}, 'home_page_view_options')
            return;
        }

        if(clicked_tag_name == this.props.app_state.loc['1264bo']/* 'direct-message 💬' */){
            this.props.reload_all_my_direct_messages()
        }
        
        var posts_to_load = []
        var targeted_accounts = []
        var searched_data = this.state.page_search_data[id] || ''
        var searched_tags = this.state.tags_search_data[id] || []
        if(searched_tags != null){
            posts_to_load = posts_to_load.concat(searched_tags)
        }
        var contained_words_in_string = (searched_data.match(/(["'])(.*?)\1/g) || []).map(s => s.slice(1, -1));
        contained_words_in_string.forEach(async word => {
            var trimmed_word = word.trim().toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
            if(!trimmed_word.includes(' ') && trimmed_word.length > 3){
                const e5_id = await this.get_alias_account_if_any(trimmed_word)
                if(e5_id != null){
                    if(!targeted_accounts.includes(e5_id)){
                        targeted_accounts.push(e5_id)
                    }
                }else{
                    if(!posts_to_load.includes(trimmed_word)){
                        posts_to_load.push(trimmed_word);
                    }
                }
            }
        });
        var the_other_words = searched_data.replace(/[^a-zA-Z0-9 ]/g, ' ').split(' ')
        the_other_words.forEach(async word => {
            var trimmed_word = word.trim().toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
            if(trimmed_word.length > 3){
                const e5_id = await this.get_alias_account_if_any(trimmed_word)
                if(e5_id != null){
                    if(!targeted_accounts.includes(e5_id)){
                        targeted_accounts.push(e5_id)
                    }
                }else{
                    if(!posts_to_load.includes(trimmed_word)){
                        posts_to_load.push(trimmed_word);
                    }
                }
            }
        });


        if(posts_to_load.length == 0 && (id == this.props.app_state.loc['1264k']/* 'audioport' */+this.props.app_state.loc['1264l']/* 'acquired' */ || id == this.props.app_state.loc['1264k']/* 'audioport' */+this.props.app_state.loc['1264m']/* 'playlists' */)){
            //if viewing my collection or my playlists, load my albums first
            posts_to_load = posts_to_load.concat(this.props.app_state.my_albums)
        }
        

        if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1264at']/* 'participated ✍' */)){
            var my_objects = this.props.app_state.my_objects
            var my_channels = this.props.app_state.my_channels
            var my_polls = this.props.app_state.my_polls
            
            if(id == this.props.app_state.loc['1264ao']/* 'polls' */){
                targeted_accounts = targeted_accounts.concat(my_polls)
            }
            else if(id == this.props.app_state.loc['1214']/* 'channels' */){
                targeted_accounts = targeted_accounts.concat(my_channels)
            }
            else{
                targeted_accounts = targeted_accounts.concat(my_objects)
            }
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1264ag']/* 'following' */)){
            const following_tags = this.state.page == '?' ? this.get_job_section_tags() : this.get_explore_section_tags().concat(this.props.app_state.my_paid_subscription_e5_ids)
            posts_to_load = posts_to_load.concat(following_tags.current_tags, following_tags.extra_tags)
            targeted_accounts = targeted_accounts.concat(this.props.app_state.followed_accounts, primary_following)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1222']/* 'pinned 📌' */)){
            posts_to_load = posts_to_load.concat(this.state.all_pinns)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1203']/* 'viewed' */)){
            posts_to_load = posts_to_load.concat(this.state.viewed_objects)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1204']/* 'created' */)){
            Object.keys(this.props.app_state.user_account_id).forEach(e5 => {
                const user_account_id = this.props.app_state.user_account_id[e5]
                if(user_account_id != 1){
                    const e5_id = e5+':'+user_account_id
                    targeted_accounts.push(e5_id)
                }
            });
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1264at']/* 'participated ✍' */)){
            posts_to_load = posts_to_load.concat(this.props.app_state.my_channels, this.props.app_state.my_objects)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1264cb']/* 'auto-stacked 🔁' */)){
            posts_to_load = posts_to_load.concat(this.state.auto_stack)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1205']/* 'applied' */)){
            var all_applications = this.get_all_sorted_objects(this.props.app_state.my_applications)
            var all_job_mappings = this.get_all_sorted_objects_mappings(this.props.app_state.created_job_mappings)
            for(var i=0; i<all_applications.length; i++){
                var job_id = all_applications[i]['event'].returnValues.p1
                var job_obj = all_job_mappings[job_id]
                if(job_obj != null){
                    posts_to_load.push(job_id+job_obj['e5'])
                }
            }
            posts_to_load = posts_to_load.concat(this.props.app_state.my_applications2)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1264ae']/* 'my-responses' */)){
            posts_to_load = posts_to_load.concat(this.props.app_state.my_bag_applications2)
        }

        var me = this;
        setTimeout(function() {
            me.update_scroll_position()
        }, (1 * 100));

        setTimeout(function() {
            me.reload_object_album_arts_if_any()
        }, (1 * 400));

        await this.props.fetch_objects_to_load_from_searched_tags(posts_to_load, selected_page, searched_data, targeted_accounts)
    }

    reload_object_album_arts_if_any(){
        const selected_page = this.get_selected_page()
        if(selected_page == this.props.app_state.loc['1219']/* 'spends' */){
            this.props.reload_objects_album_arts(this.get_spend_token_items())
        }
        else if(selected_page == this.props.app_state.loc['1218']/* 'ends' */){
            this.props.reload_objects_album_arts(this.get_end_token_items())
        }
        else if(selected_page == this.props.app_state.loc['1215']/* 'storefront' */){
            this.props.reload_objects_album_arts(this.get_storefront_items())
        }
        else if(selected_page == this.props.app_state.loc['1264k']/* 'audioport' */){
            this.props.reload_objects_album_arts(this.get_audio_items())
        }
        else if(selected_page == this.props.app_state.loc['1264p']/* 'videoport' */){
            this.props.reload_objects_album_arts(this.get_video_items())
        }
        else if(selected_page == this.props.app_state.loc['1264s']/* 'nitro' */){
            this.props.reload_objects_album_arts(this.get_nitro_items())
        }
    }

    set_account_in_search_then_reload_section_data(id, selected_page, target_account){
        var clone = structuredClone(this.state.page_search_data)
        clone[id] = target_account
        this.setState({page_search_data: clone})
        var me = this;
        setTimeout(function() {
            me.reload_section_data(id, selected_page)
        }, (1 * 10));
    }

    async reload_section_data(id, selected_page){
        var posts_to_load = []
        var targeted_accounts = []
        var searched_data = this.state.page_search_data[id] || ''
        var searched_tags = this.state.tags_search_data[id] || []
        if(searched_tags != null){
            posts_to_load = posts_to_load.concat(searched_tags)
        }
        
        var contained_words_in_string = (searched_data.match(/(["'])(.*?)\1/g) || []).map(s => s.slice(1, -1));
        contained_words_in_string.forEach(async word => {
            var trimmed_word = word.trim().toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
            if(!trimmed_word.includes(' ') && trimmed_word.length > 3){
                const e5_id = await this.get_alias_account_if_any(trimmed_word)
                if(e5_id != null){
                    if(!targeted_accounts.includes(e5_id)){
                        targeted_accounts.push(e5_id)
                    }
                }else{
                    if(!posts_to_load.includes(trimmed_word)){
                        posts_to_load.push(trimmed_word);
                    }
                }
            }
        });
        var the_other_words = searched_data.replace(/[^a-zA-Z0-9 ]/g, ' ').split(' ')
        the_other_words.forEach(async word => {
            var trimmed_word = word.trim().toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
            if(trimmed_word.length > 3){
                const e5_id = await this.get_alias_account_if_any(trimmed_word)
                if(e5_id != null){
                    if(!targeted_accounts.includes(e5_id)){
                        targeted_accounts.push(e5_id)
                    }
                }else{
                    if(!posts_to_load.includes(trimmed_word)){
                        posts_to_load.push(trimmed_word);
                    }
                }
            }
        });


        if(posts_to_load.length == 0 && (id == this.props.app_state.loc['1264k']/* 'audioport' */+this.props.app_state.loc['1264l']/* 'acquired' */ || id == this.props.app_state.loc['1264k']/* 'audioport' */+this.props.app_state.loc['1264m']/* 'playlists' */)){
            //if viewing my collection or my playlists, load my albums first
            posts_to_load = posts_to_load.concat(this.props.app_state.my_albums)
        }
        

        if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1264at']/* 'participated ✍' */)){
            var my_objects = this.props.app_state.my_objects
            var my_channels = this.props.app_state.my_channels
            var my_polls = this.props.app_state.my_polls
            
            if(id == this.props.app_state.loc['1264ao']/* 'polls' */){
                targeted_accounts = targeted_accounts.concat(my_polls)
            }
            else if(id == this.props.app_state.loc['1214']/* 'channels' */){
                targeted_accounts = targeted_accounts.concat(my_channels)
            }
            else{
                targeted_accounts = targeted_accounts.concat(my_objects)
            }
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1264ag']/* 'following' */)){
            const following_tags = this.state.page == '?' ? this.get_job_section_tags() : this.get_explore_section_tags().concat(this.props.app_state.my_paid_subscription_e5_ids)
            posts_to_load = posts_to_load.concat(following_tags.current_tags, following_tags.extra_tags)
            targeted_accounts = targeted_accounts.concat(this.props.app_state.followed_accounts, primary_following)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1222']/* 'pinned 📌' */)){
            posts_to_load = posts_to_load.concat(this.state.all_pinns)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1203']/* 'viewed' */)){
            posts_to_load = posts_to_load.concat(this.state.viewed_objects)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1204']/* 'created' */)){
            Object.keys(this.props.app_state.user_account_id).forEach(e5 => {
                const user_account_id = this.props.app_state.user_account_id[e5]
                if(user_account_id != 1){
                    const e5_id = e5+':'+user_account_id
                    targeted_accounts.push(e5_id)
                }
            });
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1264cb']/* 'auto-stacked 🔁' */)){
            posts_to_load = posts_to_load.concat(this.state.auto_stack)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1205']/* 'applied' */)){
            var all_applications = this.get_all_sorted_objects(this.props.app_state.my_applications)
            var all_job_mappings = this.get_all_sorted_objects_mappings(this.props.app_state.created_job_mappings)
            for(var i=0; i<all_applications.length; i++){
                var job_id = all_applications[i]['event'].returnValues.p1
                var job_obj = all_job_mappings[job_id]
                if(job_obj != null){
                    posts_to_load.push(job_id+job_obj['e5'])
                }
            }
            posts_to_load = posts_to_load.concat(this.props.app_state.my_applications2)
        }
        else if(posts_to_load.length == 0 && id.includes(this.props.app_state.loc['1264ae']/* 'my-responses' */)){
            posts_to_load = posts_to_load.concat(this.props.app_state.my_bag_applications2)
        }
        
        const page_id = this.get_page_id()
        const viewed_items_data_clone = structuredClone(this.state.viewed_items_data)
        const page_searched_item = this.state.page_search_data[page_id] || ''
        if(viewed_items_data_clone[page_searched_item] == null){
            viewed_items_data_clone[page_searched_item] = {}
        }
        viewed_items_data_clone[page_searched_item][page_id] = []
        this.setState({viewed_items_data: viewed_items_data_clone})


        await this.props.fetch_objects_to_load_from_searched_tags(posts_to_load, selected_page, searched_data, targeted_accounts)
        this.reload_object_album_arts_if_any()
    }

    
    set_page_scroll(pos, viewed_items, page){
        if(Date.now() - this.navbar_change_time < 500) return;
        if(this.page_scroll_data == null) this.page_scroll_data = {}

        if(this.state.page == 'm'){

        }else
        if(this.state.page == '?'){
            var selected_item = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)
            var id = this.state.work_page_tags_object['i'].active + selected_item
            if(pos == 0){
                if(this.page_scroll_data[id] != null && this.page_scroll_data[id] <= 65){
                    this.page_scroll_data[id] = pos
                }
            }else{
                this.page_scroll_data[id] = pos
            }
        }
        else if(this.state.page == 'e'){
            var selected_item = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)
            var id = this.state.explore_page_tags_object['i'].active + selected_item
            if(pos == 0){
                if(this.page_scroll_data[id] != null && this.page_scroll_data[id] <= 65){
                    this.page_scroll_data[id] = pos
                }
            }else{
                this.page_scroll_data[id] = pos
            }
        }
        else{
            //wallet
            var selected_item = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)
            var id = selected_item
            if(pos == 0){
                if(this.page_scroll_data[id] != null && this.page_scroll_data[id] <= 65){
                    this.page_scroll_data[id] = pos
                }
            }else{
                this.page_scroll_data[id] = pos
            }
        }


        if(pos != 0){
            const viewed_items_data_clone = structuredClone(this.state.viewed_items_data)
            const page_searched_item = this.state.page_search_data[page] || ''
            if(viewed_items_data_clone[page_searched_item] == null){
                viewed_items_data_clone[page_searched_item] = {}
            }
            if(viewed_items_data_clone[page_searched_item][page] == null){
                viewed_items_data_clone[page_searched_item][page] = []
            }
            viewed_items.forEach(viewed_item_id => {
                if(!viewed_items_data_clone[page_searched_item][page].includes(viewed_item_id)){
                    viewed_items_data_clone[page_searched_item][page].push(viewed_item_id)
                }
            });

            this.setState({viewed_items_data: viewed_items_data_clone})
        }

        
    }

    update_scroll_position(){
        if(this.page_scroll_data == null) this.page_scroll_data = {}

        if(this.state.page == 'm'){

        }else
        if(this.state.page == '?'){
            var selected_item = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)
            var id = this.state.work_page_tags_object['i'].active + selected_item

            var scroll_pos = this.page_scroll_data[id]
            if(scroll_pos == null) scroll_pos = 0;
           
            var selected_tag = this.state.work_page_tags_object['i'].active
            if(selected_tag == 'e' || selected_tag == this.props.app_state.loc['1196']/* 'jobs' */){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_jobs_list(scroll_pos)
                }
            } 
            else if(selected_tag == this.props.app_state.loc['1197']/* 'contracts' */){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_contract_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1199']/* 'proposals' */ ){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_proposal_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1200']/* 'subscriptions' */ ){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_subscription_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1201']/* 'mail' */){
                if(selected_item == this.props.app_state.loc['1264bo']/* 'direct-message 💬' */){
                    this.work_list_section.current?.set_direct_mail_list(scroll_pos)
                }
                else{
                    this.work_list_section.current?.set_mail_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1198']/* 'contractors' */){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_contractor_list(scroll_pos)
                }
            }
        }
        else if(this.state.page == 'e'){
            var selected_item = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)
            var id = this.state.explore_page_tags_object['i'].active + selected_item

            var scroll_pos = this.page_scroll_data[id]
            if(scroll_pos == null) scroll_pos = 0;
            
            var selected_tag = this.state.explore_page_tags_object['i'].active
            if(selected_tag == this.props.app_state.loc['1212']/* 'E5s' */ || selected_tag == 'e'){
                var selected_item = this.get_selected_item(this.state.explore_page_tags_object, selected_tag)
                if(selected_item == this.props.app_state.loc['1221']/* 'blockexplorer 🗺️' */){
                    if(this.explore_list_section.current != null){
                        this.explore_list_section.current?.set_searched_account_list(scroll_pos)
                    }
                }else{
                    if(this.explore_list_section.current != null){
                        this.explore_list_section.current?.set_e5_list(scroll_pos)
                    }
                }
            }
            else if(selected_tag == this.props.app_state.loc['1213']/* 'posts' */ ){
               if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_post_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1214']/* 'channels' */ ){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_channel_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1215']/* 'storefront' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_storefront_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1216']/* 'bags' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_bag_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1264k']/* 'audioport' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_audio_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1264p']/* 'videoport' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_video_list(scroll_pos)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1264ao']/* 'polls' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_poll_list(scroll_pos)
                }
            }

        }
        else{
            //wallet
            var selected_item = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)
            var id = selected_item

            var scroll_pos = this.page_scroll_data[id]
            if(scroll_pos == null) scroll_pos = 0;

            if(selected_item == this.props.app_state.loc['1264j']/* 'coins 🪙' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_coin_list(scroll_pos)
                }
            }
            else if(selected_item == this.props.app_state.loc['1217']/* 'ethers ⚗️' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_ether_list(scroll_pos)
                }
            }
            else if(selected_item == this.props.app_state.loc['1218']/* 'ends ☝️' */ ){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_end_list(scroll_pos)
                }
            }
            else if(selected_item == this.props.app_state.loc['1219']/* 'spends 🫰' */ ){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_spend_list(scroll_pos)
                }
            }
            else if(selected_item == this.props.app_state.loc['1264ai']/* 'bills' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_bills_list(scroll_pos)
                }
            }
            else if(selected_item == this.props.app_state.loc['1264bw']/* 'certificates' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_certificate_list(scroll_pos)
                }
            }
            else if(selected_item == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_crossexchange_list(scroll_pos)
                }
            }
            
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
    }

    update_scroll_position2(ignore_notification_if_at_top){
        if(this.page_scroll_data == null) this.page_scroll_data = {}

        if(this.state.page == 'm'){

        }else
        if(this.state.page == '?'){
            var selected_item = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)
            var id = this.state.work_page_tags_object['i'].active + selected_item

            // var scroll_pos = this.page_scroll_data[id]
            if(this.page_scroll_data[id] == null || this.page_scroll_data[id] == 0){
                if(ignore_notification_if_at_top != true){
                    // this.render_top_notification(this.props.app_state.loc['1264bh']/* 'You\'re already at the top.' */, 2300)
                }
            }else{
                this.render_top_notification(this.props.app_state.loc['1264bi']/* 'Scrolling to the top...' */, 1500)
            }
            var scroll_pos = 0
            if(scroll_pos == null) scroll_pos = 0;
           
            var selected_tag = this.state.work_page_tags_object['i'].active
            if(selected_tag == 'e' || selected_tag == this.props.app_state.loc['1196']/* 'jobs' */){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_jobs_list(scroll_pos, true)
                }
            } 
            else if(selected_tag == this.props.app_state.loc['1197']/* 'contracts' */){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_contract_list(scroll_pos, true)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1199']/* 'proposals' */ ){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_proposal_list(scroll_pos, true)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1200']/* 'subscriptions' */ ){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_subscription_list(scroll_pos, true)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1201']/* 'mail' */){
                if(this.work_list_section.current != null){
                    if(selected_item == this.props.app_state.loc['1264bo']/* 'direct-message 💬' */){
                        this.work_list_section.current?.set_direct_mail_list(scroll_pos, true)
                    }
                    else{
                        this.work_list_section.current?.set_mail_list(scroll_pos, true)
                    }
                }
            }
            else if(selected_tag == this.props.app_state.loc['1198']/* 'contractors' */){
                if(this.work_list_section.current != null){
                    this.work_list_section.current?.set_contractor_list(scroll_pos, true)
                }
            }
        }
        else if(this.state.page == 'e'){
            var selected_item = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)
            var id = this.state.explore_page_tags_object['i'].active + selected_item

            // var scroll_pos = this.page_scroll_data[id]
            if(this.page_scroll_data[id] == null || this.page_scroll_data[id] == 0){
                // this.render_top_notification(this.props.app_state.loc['1264bh']/* 'You\'re already at the top.' */, 2300)
            }else{
                this.render_top_notification(this.props.app_state.loc['1264bi']/* 'Scrolling to the top...' */, 1500)
            }
            var scroll_pos = 0
            if(scroll_pos == null) scroll_pos = 0;
            
            var selected_tag = this.state.explore_page_tags_object['i'].active
            if(selected_tag == this.props.app_state.loc['1212']/* 'E5s' */ || selected_tag == 'e'){
                var selected_item = this.get_selected_item(this.state.explore_page_tags_object, selected_tag)
                if(selected_item == this.props.app_state.loc['1221']/* 'blockexplorer 🗺️' */){
                    if(this.explore_list_section.current != null){
                        this.explore_list_section.current?.set_searched_account_list(scroll_pos, true)
                    }
                }else{
                    if(this.explore_list_section.current != null){
                        this.explore_list_section.current?.set_e5_list(scroll_pos, true)
                    }
                }
            }
            else if(selected_tag == this.props.app_state.loc['1213']/* 'posts' */ ){
               if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_post_list(scroll_pos, true)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1214']/* 'channels' */ ){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_channel_list(scroll_pos, true)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1215']/* 'storefront' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_storefront_list(scroll_pos, true)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1216']/* 'bags' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_bag_list(scroll_pos, true)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1264k']/* 'audioport' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_audio_list(scroll_pos, true)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1264p']/* 'videoport' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_video_list(scroll_pos, true)
                }
            }
            else if(selected_tag == this.props.app_state.loc['1264ao']/* 'polls' */){
                if(this.explore_list_section.current != null){
                    this.explore_list_section.current?.set_poll_list(scroll_pos, true)
                }
            }
        }
        else{
            //wallet
            var selected_item = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)
            var id = selected_item

            // var scroll_pos = this.page_scroll_data[id]
            if(this.page_scroll_data[id] == null || this.page_scroll_data[id] == 0){
                // this.render_top_notification(this.props.app_state.loc['1264bh']/* 'You\'re already at the top.' */, 2300)
            }else{
                this.render_top_notification(this.props.app_state.loc['1264bi']/* 'Scrolling to the top...' */, 1500)
            }
            var scroll_pos = 0
            if(scroll_pos == null) scroll_pos = 0;

            if(selected_item == this.props.app_state.loc['1264j']/* 'coins 🪙' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_coin_list(scroll_pos, true)
                }
            }
            else if(selected_item == this.props.app_state.loc['1217']/* 'ethers ⚗️' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_ether_list(scroll_pos, true)
                }
            }
            else if(selected_item == this.props.app_state.loc['1218']/* 'ends ☝️' */ ){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_end_list(scroll_pos, true)
                }
            }
            else if(selected_item == this.props.app_state.loc['1219']/* 'spends 🫰' */ ){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_spend_list(scroll_pos, true)
                }
            }
            else if(selected_item == this.props.app_state.loc['1264ai']/* 'bills' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_bills_list(scroll_pos, true)
                }
            }
            else if(selected_item == this.props.app_state.loc['1264bw']/* 'certificates' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_certificate_list(scroll_pos, true)
                }
            }
            else if(selected_item == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
                if(this.wallet_list_section.current != null){
                    this.wallet_list_section.current?.set_crossexchange_list(scroll_pos, true)
                }
            }
            
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()

        if(ignore_notification_if_at_top == true){
            const page = this.get_page_id()
            const viewed_items_data_clone = structuredClone(this.state.viewed_items_data)
            const page_searched_item = this.state.page_search_data[page] || ''
            if(viewed_items_data_clone[page_searched_item] == null){
                viewed_items_data_clone[page_searched_item] = {}
            }
            viewed_items_data_clone[page_searched_item][page] = []
            this.setState({viewed_items_data: viewed_items_data_clone})
        }
    }

    get_tags_object(page){
        if(page == '?'){
            return this.state.work_page_tags_object;
        }
        else if(page == 'e'){
            return this.state.explore_page_tags_object;
        }
        else{
            //wallet
            return this.state.wallet_page_tags_object;
        }
    }

    async perform_fractionalized_certificate_search(searched_data, object){
        const posts_to_load = [object['e5_id']]   
        const targeted_accounts = []     
        const contained_words_in_string = (searched_data.match(/(["'])(.*?)\1/g) || []).map(s => s.slice(1, -1));
        contained_words_in_string.forEach(async word => {
            const trimmed_word = word.trim().toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
            if(!trimmed_word.includes(' ') && trimmed_word.length > 3){
                const e5_id = await this.get_alias_account_if_any(trimmed_word)
                if(e5_id != null){
                    if(!targeted_accounts.includes(e5_id)){
                        targeted_accounts.push(e5_id)
                    }
                }else{
                    if(!posts_to_load.includes(trimmed_word)){
                        posts_to_load.push(trimmed_word);
                    }
                }
            }
        });
        const the_other_words = searched_data.replace(/[^a-zA-Z0-9 ]/g, ' ').split(' ')
        the_other_words.forEach(async word => {
            const trimmed_word = word.trim().toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
            if(trimmed_word.length > 3){
                const e5_id = await this.get_alias_account_if_any(trimmed_word)
                if(e5_id != null){
                    if(!targeted_accounts.includes(e5_id)){
                        targeted_accounts.push(e5_id)
                    }
                }else{
                    if(!posts_to_load.includes(trimmed_word)){
                        posts_to_load.push(trimmed_word);
                    }
                }
            }
        });

        await this.props.fetch_objects_to_load_from_searched_tags(posts_to_load, 'w', searched_data, targeted_accounts)
    }






    get_e5_data(){
        var data = []
        var contract_id_data = this.props.app_state.e5s['data']
        for (let i = 0; i < contract_id_data.length; i++) {
            if(this.props.app_state.created_contract_mapping[contract_id_data[i]] != null && this.props.app_state.addresses[contract_id_data[i]] != null){
                data.push({'data':this.props.app_state.created_contract_mapping[contract_id_data[i]][2]['data'], 'id':contract_id_data[i]})
            }
        }
        return data
    }

    get_contract_items(all){
        var selected_option_name = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)

        if(this.state.work_page_tags_object['i'].active != this.props.app_state.loc['1197']/* 'contracts' */|| all != null){
            // return this.get_all_sorted_objects(this.props.app_state.created_contracts)
            return this.set_objects_translations(this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.created_contracts).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_contracts || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            var all_objects = this.set_objects_translations(this.sort_feed_based_on_views_and_reposts(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_all_sorted_objects(this.props.app_state.created_contracts))))))

            return all_objects.filter((object) => {
                return (object['ipfs'] == null || (object['ipfs'].contract_type != 'personal' && object['ipfs'].contract_type != 'work'))
            })
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_contracts = []
            var all_contracts = this.get_all_sorted_objects(this.props.app_state.created_contracts)
            for(var i=0; i<this.state.viewed_contracts.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_contracts[i], all_contracts)
                if(obj != null) my_viewed_contracts.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_contracts.reverse()))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_contracts = []
            var all_contracts = this.get_all_sorted_objects(this.props.app_state.created_contracts)
            for(var i=0; i<this.state.pinned_contract.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_contract[i], all_contracts)
                if(obj != null) my_viewed_contracts.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_contracts.reverse()))))
        }
        else if(selected_option_name == this.props.app_state.loc['1206']/* 'entered' */){
            var my_entered_contracts = []
            var all_contracts = this.get_all_sorted_objects(this.props.app_state.created_contracts)

            for(var i=0; i<all_contracts.length; i++){
                var object = all_contracts[i]
                var expiry_time_in_seconds = object['entry_expiry']
                if(expiry_time_in_seconds != 0){
                    my_entered_contracts.push(object)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_entered_contracts))))
        }
        else if(selected_option_name == this.props.app_state.loc['1332e']/* 'main' */){
            var my_contracts = []
            var all_contracts = this.get_all_sorted_objects(this.props.app_state.created_contracts)
            for(var i = 0; i < all_contracts.length; i++){
                var id = all_contracts[i]['id']
                if(id == 2){
                    my_contracts.push(all_contracts[i])
                }
            }
            return my_contracts
        }
        else {
            var my_contracts = []
            var all_contracts = this.get_all_sorted_objects(this.props.app_state.created_contracts)
            
            for(var i = 0; i < all_contracts.length; i++){
                var post_author = all_contracts[i]['event'] == null ? 0 : all_contracts[i]['event'].returnValues.p3
                var myid = this.props.app_state.user_account_id[all_contracts[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_contracts.push(all_contracts[i])
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_contracts))))
        }
    }

    get_bag_items(all){
        var selected_option_name = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)

        var id = this.state.explore_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1216']/* 'bags' */

        if(this.state.explore_page_tags_object['i'].active != this.props.app_state.loc['1216']/* 'bags' */|| all != null){
            // return this.get_all_sorted_objects(this.props.app_state.created_bags)
            // return this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.created_bags).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_bags || {})))

            var chain_bags = this.get_all_sorted_objects(this.props.app_state.created_bags)
            var socket_bags = this.get_all_sorted_objects(this.props.app_state.socket_created_bags)
            const all_posts = this.sortByAttributeDescending(chain_bags.concat(socket_bags), 'timestamp')

            return this.set_objects_translations(this.remove_duplicates(all_posts.concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_nitros || {}), this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.socket_created_bags || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.set_objects_translations(this.sort_feed_based_on_views_and_reposts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_for_blocked_accounts(this.filter_using_searched_text(this.get_items_for_page2(id, selected_page)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_bags = []
            // var all_bags = this.remove_duplicates(this.get_items_for_page2(id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_bags || {})))
            var all_bags = this.remove_duplicates(this.get_items_for_page2(id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_bags || {}), this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.socket_created_bags || {})))
            for(var i=0; i<this.state.viewed_bags.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_bags[i], all_bags)
                if(obj != null) my_viewed_bags.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_bags.reverse()))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_bags = []
            // var all_bags = this.remove_duplicates(this.get_items_for_page2(id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_bags || {})))
            var all_bags = this.remove_duplicates(this.get_items_for_page2(id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_bags || {}), this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.socket_created_bags || {})))
            for(var i=0; i<this.state.pinned_bags.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_bags[i], all_bags)
                if(obj != null) my_viewed_bags.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_bags.reverse()))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ae']/* 'my-responses' */){
            var my_applied_bags = []
            var all_bags = this.get_items_for_page2(id, selected_page)
            var my_bag_applications2 = this.props.app_state.my_bag_applications2;
            for(var i=0; i<all_bags.length; i++){
                if(all_bags[i]['responded_to'] == true || my_bag_applications2.includes(all_bags[i]['e5_id'])){
                    my_applied_bags.push(all_bags[i])
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_applied_bags))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ag']/* 'following' */){
            var my_following_objects = []
            var all_objects = this.get_items_for_page2(id, selected_page)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var author_id = object['event'].returnValues.p3
                var follow_id = object['e5'] + ':' + author_id
                var followed_accounts = this.props.app_state.followed_accounts.concat(primary_following)
                if(followed_accounts.includes(follow_id)){
                    my_following_objects.push(object)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_following_objects))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ah']/* 'tag-targeted' */){
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags2(this.filter_using_searched_text(this.filter_by_content_channeling(this.filter_for_blocked_accounts(this.get_items_for_page2(id, selected_page))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264at']/* 'participated ✍' */){
            var my_participated_objects = []
            var all_objects = this.get_items_for_page2(id, selected_page)
            var my_objects = this.props.app_state.my_objects.concat(this.props.app_state.my_objects2)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var id = object['e5'] + ':' + object['id']
                if(my_objects.includes(id)){
                    my_participated_objects.push(object)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_participated_objects))))))
        }
        else {
            var my_bags = []
            var all_bags = this.get_items_for_page2(id, selected_page)
            for(var i = 0; i < all_bags.length; i++){
                var post_author = all_bags[i]['event'].returnValues.p3
                var myid = this.props.app_state.user_account_id[all_bags[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_bags.push(all_bags[i])
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_bags))))))
        }
    }

    get_channel_items(all){
        var selected_option_name = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)

        var page_id = this.state.explore_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1214']/* 'channels' */

        if(this.state.explore_page_tags_object['i'].active != this.props.app_state.loc['1214']/* 'channels' */|| all != null){
            // return this.get_all_sorted_objects(this.props.app_state.created_channels)
            return this.set_objects_translations(this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.created_channels).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_channels || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_views_and_reposts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_channels = []
            var created_channels = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_channels || {})))
            for(var i=0; i<this.state.viewed_channels.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_channels[i], created_channels)
                if(obj != null) my_viewed_channels.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_channels.reverse())))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_channels = []
            var created_channels = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_channels || {})))
            for(var i=0; i<this.state.pinned_channels.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_channels[i], created_channels)
                if(obj != null) my_viewed_channels.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_channels.reverse())))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ag']/* 'following' */){
            var my_following_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var author_id = object['event'].returnValues.p5
                var follow_id = object['e5'] + ':' + author_id
                var followed_accounts = this.props.app_state.followed_accounts.concat(primary_following)
                if(followed_accounts.includes(follow_id)){
                    my_following_objects.push(object)
                }
            }
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_trending_metric(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_following_objects)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ah']/* 'tag-targeted' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_my_section_tags2(this.filter_by_content_channeling(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264at']/* 'participated ✍' */){
            var my_participated_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var my_channels = this.props.app_state.my_channels.slice().concat(this.props.app_state.my_objects, this.props.app_state.my_objects2)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var id = object['e5'] + ':' + object['id']
                if(my_channels.includes(id)){
                    my_participated_objects.push(object)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_participated_objects)))))
        }
        else {
            var my_channels = []
            var created_channels = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < created_channels.length; i++){
                var channel_author = created_channels[i]['event'].returnValues.p5
                var myid = this.props.app_state.user_account_id[created_channels[i]['e5']]
                if(myid == null) myid = 1
                if(channel_author.toString() == myid.toString()){
                    my_channels.push(created_channels[i])
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_channels)))))
        }
    }

    get_contractor_items(all){
        var selected_option_name = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)

        var page_id = this.state.work_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1198']/* 'contractors' */

        if(this.state.work_page_tags_object['i'].active != this.props.app_state.loc['1198']/* 'contractors' */|| all != null){
            // return this.get_all_sorted_objects(this.props.app_state.created_contractors)
            return this.set_objects_translations(this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.created_contractors).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_contractors || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */ || selected_option_name == this.props.app_state.loc['1264br']/* contractor-map 🗺️ */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_views_and_reposts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_contractors = []
            var all_contractors = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_contractors || {})))
            for(var i=0; i<this.state.viewed_contractors.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_contractors[i], all_contractors)
                if(obj != null) my_viewed_contractors.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_contractors.reverse())))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_contractors = []
            var all_contractors = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_contractors || {})))
            for(var i=0; i<this.state.pinned_contractor.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_contractor[i], all_contractors)
                if(obj != null) my_viewed_contractors.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_contractors.reverse())))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ag']/* 'following' */){
            var my_following_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var author_id = object['event'].returnValues.p5
                var follow_id = object['e5'] + ':' + author_id
                var followed_accounts = this.props.app_state.followed_accounts.concat(primary_following)
                if(followed_accounts.includes(follow_id)){
                    my_following_objects.push(object)
                }
            }
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_following_objects))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ah']/* 'tag-targeted' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_my_section_tags2(this.filter_by_content_channeling(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))
        }
        else {
            var my_contractors = []
            var all_contractors = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_contractors.length; i++){
                var post_author = all_contractors[i]['event'].returnValues.p5
                var myid = this.props.app_state.user_account_id[all_contractors[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_contractors.push(all_contractors[i])
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_contractors)))))
        }
    }

    get_exchange_tokens(exchange_type, all){
        var token_exchanges = []

        var exchanges_from_sync;

        if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1219']/* 'spends' */){
            var selected_option_name = this.get_selected_item(this.state.wallet_page_tags_object, this.props.app_state.loc['1219']/* 'spends' */)
            var page_id = this.props.app_state.loc['1219']/* 'spends' */+selected_option_name
            var selected_page = this.props.app_state.loc['1219']/* 'spends' */

            exchanges_from_sync = this.get_items_for_page(this.get_all_sorted_objects(this.props.app_state.created_tokens), page_id, selected_page)
        }
        else{
            var selected_option_name = this.get_selected_item(this.state.wallet_page_tags_object, this.props.app_state.loc['1218']/* 'ends' */)
            var page_id = this.props.app_state.loc['1218']/* 'ends' */+selected_option_name
            var selected_page = this.props.app_state.loc['1218']/* 'ends' */

            exchanges_from_sync = this.get_items_for_page(this.get_all_sorted_objects(this.props.app_state.created_tokens), page_id, selected_page)
        }
        
        for (let i = 0; i < exchanges_from_sync.length; i++) {
            var type = exchanges_from_sync[i]['data'][0][3/* <3>token_type */]
            var e5 = exchanges_from_sync[i]['e5']
            // var obj = {
            //     'E15':{3:E35EndImg, 5:E35SpendImg}, 
            //     'E25':{3:E25EndImg, 5:E25SpendImg},
            // }
            var img = type  == 3 ? EndImg: SpendImg
            // if(exchanges_from_sync[i]['id'] == 3) img = obj[e5][3]
            // else if(exchanges_from_sync[i]['id'] == 5) img = obj[e5][5]

            if(exchanges_from_sync[i]['id'] == 3) img = this.props.app_state.e5s[e5].end_image
            else if(exchanges_from_sync[i]['id'] == 5) img = this.props.app_state.e5s[e5].spend_image
            
            var exchange_id =  exchanges_from_sync[i]['id'] + exchanges_from_sync[i]['e5']

            if(type == exchange_type){
                token_exchanges.push(
                    {
                        'data': exchanges_from_sync[i]['data'], 'id':exchanges_from_sync[i]['id'], 'e5_id':exchange_id, 'E5': exchanges_from_sync[i]['e5'], 'img':img, 'balance':exchanges_from_sync[i]['balance'], 'account_data':exchanges_from_sync[i]['account_data'], 'event':exchanges_from_sync[i]['event'], 'ipfs':exchanges_from_sync[i]['ipfs'],'exchanges_balances':exchanges_from_sync[i]['exchanges_balances'], 'moderators':exchanges_from_sync[i]['moderators'], 'access_rights_enabled':exchanges_from_sync[i]['access_rights_enabled'], 'e5':exchanges_from_sync[i]['e5'], 'exchange_ratio_data':exchanges_from_sync[i]['exchange_ratio_data'], 'proportion_ratio_data':exchanges_from_sync[i]['proportion_ratio_data'], 'token_balances_data':exchanges_from_sync[i]['token_balances_data'], 'hidden':exchanges_from_sync[i]['hidden'], 'pos':exchanges_from_sync[i]['pos'], 'timestamp':exchanges_from_sync[i]['timestamp'],
                        'author':exchanges_from_sync[i]['author'], 'object_type':exchanges_from_sync[i]['object_type'],
                    }
                )
            }
        }

        var sorted_token_exchange_data = []
        for (let i = 0; i < token_exchanges.length; i++) {
            var myid = this.props.app_state.user_account_id[token_exchanges[i]['e5']]
            if(myid == null){
                myid = 1;
            } 
            var author_account = token_exchanges[i]['event'] == null ? '':token_exchanges[i]['event'].returnValues.p3.toString() 
            if(author_account == myid.toString()){
                sorted_token_exchange_data.push(token_exchanges[i])
            }
        }
        sorted_token_exchange_data.reverse()
        for (let i = 0; i < token_exchanges.length; i++) {
            if(!sorted_token_exchange_data.includes(token_exchanges[i]) && token_exchanges[i]['balance'] != 0){
                sorted_token_exchange_data.push(token_exchanges[i])
            }
        }
        for (let i = 0; i < token_exchanges.length; i++) {
            if(!sorted_token_exchange_data.includes(token_exchanges[i]) && (token_exchanges[i]['id'] == 3 || token_exchanges[i]['id'] == 5)){
                sorted_token_exchange_data.push(token_exchanges[i])
            }
        }
        for (let i = 0; i < token_exchanges.length; i++) {
            if(!sorted_token_exchange_data.includes(token_exchanges[i])){
                sorted_token_exchange_data.push(token_exchanges[i])
            }
        }

        if(all != null){
            return sorted_token_exchange_data
        }

        return this.set_objects_translations(this.filter_by_content_channeling2(this.filter_using_searched_text(this.filter_for_blocked_accounts(sorted_token_exchange_data))))
    }

    get_spend_token_items(all){
        var selected_option_name = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)

        if(this.state.wallet_page_tags_object['i'].active != this.props.app_state.loc['1219']/* 'spends' */|| all != null){
            return this.get_exchange_tokens(5, all)
        }
        
        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.sort_feed_based_on_views_and_reposts(this.get_exchange_tokens(5, all))
        }
        else if(selected_option_name == this.props.app_state.loc['1264bb']/* 'main ⚪' */){
            var all_tokens = this.get_exchange_tokens(5, all)
            var main_tokens = all_tokens.filter(function (object) {
                return (object['id'] == 5)
            })
            return main_tokens
        }
        else if(selected_option_name == this.props.app_state.loc['1264t']/* 'bought 👩‍💻' */){
            var all_tokens = this.get_exchange_tokens(5, all)
            var main_tokens = all_tokens.filter(function (object) {
                return (object['balance'] != 0)
            })
            return main_tokens
        }
        else if(selected_option_name == this.props.app_state.loc['1264bc']/* 'hyper 🌟' */){
            var all_tokens = this.get_exchange_tokens(5, all)
            const end_token_list = this.props.app_state.end_tokens
            var main_tokens = all_tokens.filter(function (object) {
                return (end_token_list[object['e5']].includes(object['id']))
            })
            return main_tokens
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var all_tokens = this.get_exchange_tokens(5, all)
            const viewed = this.state.viewed_tokens
            var main_tokens = all_tokens.filter(function (object) {
                return (viewed.includes(object['id']))
            })
            return main_tokens
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var all_tokens = this.get_exchange_tokens(5, all)
            const pinned = this.state.pinned_tokens
            var main_tokens = all_tokens.filter(function (object) {
                return (pinned.includes(object['id']))
            })
            return main_tokens
        }
        else {
            var all_tokens = this.get_exchange_tokens(5, all)
            const me = this.props.app_state.user_account_id
            var main_tokens = all_tokens.filter(function (object) {
                return (me[object['e5']] == object['author'])
            })
            return main_tokens
        }
    }

    get_end_token_items(all){
        var selected_option_name = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)

        if(this.state.wallet_page_tags_object['i'].active != this.props.app_state.loc['1218']/* 'ends' */ || all != null){
            return this.get_exchange_tokens(3, all)
        }
        
        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.sort_feed_based_on_views_and_reposts(this.get_exchange_tokens(3, all))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ba']/* 'main ⚫' */){
            var all_tokens = this.get_exchange_tokens(3, all)
            var main_tokens = all_tokens.filter(function (object) {
                return (object['id'] == 3)
            })
            return main_tokens
        }
        else if(selected_option_name == this.props.app_state.loc['1264t']/* 'bought 👩‍💻' */){
            var all_tokens = this.get_exchange_tokens(3, all)
            var main_tokens = all_tokens.filter(function (object) {
                return (object['balance'] != 0)
            })
            return main_tokens
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var all_tokens = this.get_exchange_tokens(3, all)
            const viewed_tokens = this.state.viewed_tokens
            var main_tokens = all_tokens.filter(function (object) {
                return (viewed_tokens.includes(object['id']))
            })
            return main_tokens
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var all_tokens = this.get_exchange_tokens(3, all)
            const pinned = this.state.pinned_tokens
            var main_tokens = all_tokens.filter(function (object) {
                return (pinned.includes(object['id']))
            })
            return main_tokens
        }
        else if(selected_option_name == this.props.app_state.loc['1264bf']/* 'E-Tokens 📈' */){
            var all_tokens = this.get_exchange_tokens(3, all)
            const current_e5 = this.props.app_state.selected_e5
            var e_tokens = all_tokens.filter(function (object) {
                return (object['ipfs'] != null && object['ipfs'].token_type == 'e'/*  && object['e5'] == current_e5 */)
            })
            return this.sortByAttributeDescending(e_tokens, 'spend_balance')
        }
        else {
            var all_tokens = this.get_exchange_tokens(3, all)
            const me = this.props.app_state.user_account_id 
            var main_tokens = all_tokens.filter(function (object) {
                return (me[object['e5']] == object['author'])
            })
            return main_tokens
        }
    }

    get_job_items(all){
        var selected_option_name = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)

        var page_id = this.state.work_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1196']/* 'jobs' */

        if(this.state.work_page_tags_object['i'].active != this.props.app_state.loc['1196']/* 'jobs' */|| all != null){
            var chain_jobs = this.get_all_sorted_objects(this.props.app_state.created_jobs)
            var socket_jobs = this.get_all_sorted_objects(this.props.app_state.socket_created_jobs)
            const all_jobs = this.sortByAttributeDescending(chain_jobs.concat(socket_jobs), 'timestamp')
            // return all_jobs
            return this.set_objects_translations(this.remove_duplicates(all_jobs.concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_jobs || {}), this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.socket_created_jobs || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */ || selected_option_name == this.props.app_state.loc['1264bq']/* job-map 🗺️ */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_views_and_reposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page)))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_jobs = []
            var all_jobs = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_jobs || {}), this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.socket_created_jobs || {})))
            for(var i=0; i<this.state.viewed_jobs.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_jobs[i], all_jobs)
                if(obj != null) my_viewed_jobs.push(obj)
            }
            
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_jobs.reverse()))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_jobs = []
            var all_jobs = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_jobs || {}), this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.socket_created_jobs || {})))
            for(var i=0; i<this.state.pinned_job.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_job[i], all_jobs)
                if(obj != null) my_viewed_jobs.push(obj)
            }
            
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_jobs.reverse()))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1205']/* 'applied' */){
            var my_applied_jobs = []
            var all_jobs = this.get_items_for_page2(page_id, selected_page)
            var all_applications = this.get_all_sorted_objects(this.props.app_state.my_applications)
            var all_job_mappings = this.get_all_sorted_objects_mappings(this.props.app_state.created_job_mappings)
            
            for(var i=0; i<all_applications.length; i++){
                var job_id = all_applications[i]['event'].returnValues.p1
                var job_obj = all_job_mappings[job_id]
                if(job_obj != null && !my_applied_jobs.includes(job_obj)){
                    my_applied_jobs.push(job_obj)
                }
            }
            var my_applications2 = this.props.app_state.my_applications2;
            my_applications2.forEach(job_id => {
                var job_obj = all_jobs.find((obj) => obj['e5_id'] == job_id);
                if(job_obj != null && !my_applied_jobs.includes(job_obj)){
                    my_applied_jobs.push(job_obj)
                }
            });
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_applied_jobs))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ag']/* 'following' */){
            var my_following_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var followed_accounts = this.props.app_state.followed_accounts.concat(primary_following)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var author_id = object['event'].returnValues.p5
                var follow_id = object['e5'] + ':' + author_id
                if(followed_accounts.includes(follow_id)){
                    my_following_objects.push(object)
                }
            }
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_following_objects))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ah']/* 'tag-targeted' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_my_section_tags2(this.filter_by_content_channeling(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264at']/* 'participated ✍' */){
            var my_participated_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var my_objects = this.props.app_state.my_objects.concat(this.props.app_state.my_objects2)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var id = object['e5'] + ':' + object['id']
                if(my_objects.includes(id)){
                    my_participated_objects.push(object)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_participated_objects)))))
        }
        else {
            var my_jobs = []
            var all_jobs = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_jobs.length; i++){
                var post_author = all_jobs[i]['event'].returnValues.p5
                var myid = this.props.app_state.user_account_id[all_jobs[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_jobs.push(all_jobs[i])
                }
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_jobs))))))
        }
    }

    get_mail_items(all){
        var selected_option_name = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)

        if(this.state.work_page_tags_object['i'].active != this.props.app_state.loc['1201']/* 'mail' */|| all != null){
            var all_mail = this.get_all_mail()
            return this.sortByAttributeDescending(all_mail, 'newest_message_time')
        }

        else if(selected_option_name == this.props.app_state.loc['1208']/* 'received' */){
            var received_mail = this.get_combined_created_mail('received_mail')
            return this.filter_using_searched_text(this.filter_for_blocked_accounts(this.sortByAttributeDescending(received_mail, 'newest_message_time')))
        }
        // else if(selected_option_name == this.props.app_state.loc['1210']/* 'active' */){
        //     var all_mail = this.get_all_mail()
        //     return this.filter_using_searched_text(this.filter_for_blocked_accounts(this.sortByAttributeDescending(all_mail, 'newest_message_time')))
        // }
        else {
            //sent
            var created_mail = this.get_combined_created_mail('created_mail')
            return this.filter_using_searched_text(this.filter_for_blocked_accounts(this.sortByAttributeDescending(created_mail, 'newest_message_time')))
        }
    }

    get_all_mail(){
        var mail_objects = []
        var all_messages = this.props.app_state.all_mail
        var all_messages2 = this.props.app_state.socket_all_mail
        for(const convo_id in all_messages){
            if(all_messages.hasOwnProperty(convo_id)){
                var convo_messages = all_messages[convo_id]
                convo_messages.forEach(message => {
                    if(message['ipfs'] != null && message['ipfs'].entered_title_text != null){
                        mail_objects.push(message)
                    }
                });
            }
        }
        for(const convo_id in all_messages2){
            if(all_messages2.hasOwnProperty(convo_id)){
                var convo_messages = all_messages2[convo_id]
                convo_messages.forEach(message => {
                    if(message['ipfs'] != null && message['ipfs'].entered_title_text != null){
                        mail_objects.push(message)
                    }
                });
            }
        }
        return this.sortByAttributeDescending(mail_objects, 'timestamp')
    }

    get_convo_messages(convo_id){
        var all_messages = []

        var created_mail = this.get_combined_created_mail('created_mail')
        var received_mail = this.get_combined_created_mail('received_mail')
        
        var created_messages = created_mail['mail_activity'][convo_id]
        var received_messages = received_mail['mail_activity'][convo_id]

        if(received_messages != null){
            for(var i=0; i<received_messages.length; i++){
                if(received_messages[i]['ipfs']!=null && received_messages[i]['ipfs'].entered_title_text == null){
                    all_messages.push(received_messages[i])
                }
            }
        }
        if(created_messages != null){
            for(var i=0; i<created_messages.length; i++){
                if(created_messages[i]['ipfs']!=null && created_messages[i]['ipfs'].entered_title_text == null){
                    all_messages.push(created_messages[i])
                }
            }
        }

        // all_messages = (this.sortByAttributeDescending(all_messages, 'time')).reverse()
                
        return all_messages
    }

    get_combined_created_mail(created_or_received){
        var mail_objects = []
        var all_messages = this.props.app_state.all_mail
        var all_messages2 = this.props.app_state.socket_all_mail
        var created_mail_obj = created_or_received == 'created_mail' ? 'sent' : 'received'
        for(const convo_id in all_messages){
            if(all_messages.hasOwnProperty(convo_id)){
                var convo_messages = all_messages[convo_id]
                convo_messages.forEach(message => {
                    if(message['type'] == created_mail_obj && message['ipfs'] != null &&  message['ipfs'].entered_title_text != null){
                        mail_objects.push(message)
                    }
                });
            }
        }
        for(const convo_id in all_messages2){
            if(all_messages2.hasOwnProperty(convo_id)){
                var convo_messages = all_messages2[convo_id]
                convo_messages.forEach(message => {
                    if(message['type'] == created_mail_obj && message['ipfs'] != null &&  message['ipfs'].entered_title_text != null){
                        mail_objects.push(message)
                    }
                });
            }
        }
        return this.sortByAttributeDescending(mail_objects, 'timestamp')
    }
    

    get_post_items(all){
        var selected_option_name = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)

        var page_id = this.state.explore_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1213']/* 'posts' */

        if(this.state.explore_page_tags_object['i'].active != this.props.app_state.loc['1213']/* 'posts' */|| all != null){
            var chain_posts = this.get_all_sorted_objects(this.props.app_state.created_posts)
            var socket_posts = this.get_all_sorted_objects(this.props.app_state.socket_created_posts)
            const all_posts = this.sortByAttributeDescending(chain_posts.concat(socket_posts), 'timestamp')
            // return all_posts;
            return this.set_objects_translations(this.remove_duplicates(all_posts.concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_posts || {}), this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.socket_created_posts || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.set_objects_translations(this.sort_feed_based_on_views_and_reposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_posts = []
            var all_posts = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_posts || {}), this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.socket_created_posts || {})))
            for(var i=0; i<this.state.viewed_posts.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_posts[i], all_posts)
                if(obj != null) my_viewed_posts.push(obj)
            }
            return this.set_objects_translations(this.filter_out_delisted_objects(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_posts.reverse())))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_posts = []
            var all_posts = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_posts || {}), this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.socket_created_posts || {})))
            for(var i=0; i<this.state.pinned_post.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_post[i], all_posts)
                if(obj != null) my_viewed_posts.push(obj)
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_posts.reverse()))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ag']/* 'following' */){
            var my_following_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var followed_accounts = this.props.app_state.followed_accounts.concat(primary_following)
            var my_following_reposts = this.props.app_state.posts_reposted_by_my_following['post']
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var author_id = object['event'].returnValues.p5
                var follow_id = object['e5'] + ':' + author_id
                
                if(followed_accounts.includes(follow_id) || my_following_reposts.includes(object['e5_id'])){
                    my_following_objects.push(object)
                }
            }
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_trending_metric(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_following_objects)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ah']/* 'tag-targeted' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_my_section_tags2(this.filter_by_content_channeling(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264at']/* 'participated ✍' */){
            var my_participated_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var my_objects = this.props.app_state.my_objects
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var id = object['e5'] + ':' + object['id']
                if(my_objects.includes(id)){
                    my_participated_objects.push(object)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_participated_objects)))))
        }
        else {
            var my_posts = []
            var all_posts = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_posts.length; i++){
                var post_author = all_posts[i]['event'].returnValues.p5
                var myid = this.props.app_state.user_account_id[all_posts[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_posts.push(all_posts[i])
                }
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_posts))))))
        }
    }

    get_proposal_items(all){
        var selected_option_name = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)

        var page_id = this.state.work_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1199']/* 'proposals' */

        if(this.state.work_page_tags_object['i'].active != this.props.app_state.loc['1199']/* 'proposals' */|| all != null){
            // return this.get_all_sorted_objects(this.props.app_state.my_proposals)
            return this.set_objects_translations(this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.my_proposals).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.my_proposals || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1211']/* 'my-proposals' */){
            var all_proposals = this.get_items_for_page2(page_id, selected_page)
            var main_contract_proposals = []
            for(var i=0; i<all_proposals.length; i++){
                var proposal_target_contract_authority = all_proposals[i]['data'][1/* config */][5/* <5>target_contract_authority */]
                if(proposal_target_contract_authority > 1000){
                    main_contract_proposals.push(all_proposals[i])
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(main_contract_proposals)))
        }
        else if(selected_option_name == this.props.app_state.loc['1264aa']/* 'main-contract' */){
            var all_proposals = this.get_items_for_page2(page_id, selected_page)
            var main_contract_proposals = []
            for(var i=0; i<all_proposals.length; i++){
                var proposal_target_contract_authority = all_proposals[i]['data'][1/* config */][5/* <5>target_contract_authority */]
                if(proposal_target_contract_authority == 2){
                    main_contract_proposals.push(all_proposals[i])
                }
            }
            return this.set_objects_translations(main_contract_proposals)
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_proposals = []
            var all_proposals = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.my_proposals || {})))
            for(var i=0; i<this.state.viewed_proposals.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_proposals[i], all_proposals)
                if(obj != null) my_viewed_proposals.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(my_viewed_proposals.reverse())))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_proposals = []
            var all_proposals = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.my_proposals || {})))
            for(var i=0; i<this.state.pinned_proposal.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_proposal[i], all_proposals)
                if(obj != null) my_viewed_proposals.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(my_viewed_proposals.reverse())))
        }
        else {
            var proposals = []
            var all_proposals = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_proposals.length; i++){
                var proposal_author = all_proposals[i]['event'].returnValues.p4/* should be p3 */
                var myid = this.props.app_state.user_account_id[all_proposals[i]['e5']]
                if(myid == null) myid = 1
                if(proposal_author.toString() == myid.toString()){
                    proposals.push(all_proposals[i])
                }else{
                    console.log('sender not proposal author: author->'+proposal_author+', sender id->'+myid)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(proposals)))
        }
    }

    get_storefront_items(all){
        var selected_option_name = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)

        var page_id = this.state.explore_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1215']/* 'storefront' */

        if(this.state.explore_page_tags_object['i'].active != this.props.app_state.loc['1215']/* 'storefront' */|| all != null){
            // return this.get_all_sorted_objects(this.props.app_state.created_stores)
            return this.set_objects_translations(this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.created_stores).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_stores || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_views_and_reposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page)))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_stores = []
            var all_stores = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_stores || {})))
            for(var i=0; i<this.state.viewed_stores.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_stores[i], all_stores)
                if(obj != null) my_viewed_stores.push(obj)
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_stores.reverse()))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_stores = []
            var all_stores = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_stores || {})))
            for(var i=0; i<this.state.pinned_item.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_item[i], all_stores)
                if(obj != null) my_viewed_stores.push(obj)
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_stores.reverse()))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ag']/* 'following' */){
            var my_following_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var author_id = object['event'].returnValues.p5
                var follow_id = object['e5'] + ':' + author_id
                var followed_accounts = this.props.app_state.followed_accounts.concat(primary_following)
                if(followed_accounts.includes(follow_id)){
                    my_following_objects.push(object)
                }
            }
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_following_objects))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ah']/* 'tag-targeted' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_my_section_tags2(this.filter_by_content_channeling(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264az']/* 'participated ✍' */){
            var my_participated_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var my_objects = this.props.app_state.my_objects.concat(this.props.app_state.my_objects2)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var id = object['e5'] + ':' + object['id']
                if(my_objects.includes(id) || object['participated'] == true){
                    my_participated_objects.push(object)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_participated_objects)))))
        }
        else {
            var my_stores = []
            
            var all_stores = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_stores.length; i++){
                var post_author = all_stores[i]['event'].returnValues.p5
                var myid = this.props.app_state.user_account_id[all_stores[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_stores.push(all_stores[i])
                }
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_stores))))))
        }
    }

    get_subscription_items(all){
        var selected_option_name = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)

        var page_id = this.state.work_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1200']/* 'subscriptions' */

        if(this.state.work_page_tags_object['i'].active != this.props.app_state.loc['1200']/* 'subscriptions' */|| all != null){
            // return this.get_all_sorted_objects(this.props.app_state.created_subscriptions)
            return this.set_objects_translations(this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.created_subscriptions).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_subscriptions || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.set_objects_translations(this.sort_feed_based_on_views_and_reposts(this.filter_by_content_channeling(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_subscriptions = []
            var all_subscriptions = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_subscriptions || {})))
            for(var i=0; i<this.state.viewed_subscriptions.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_subscriptions[i], all_subscriptions)
                if(obj != null) my_viewed_subscriptions.push(obj)
            }
            return this.set_objects_translations(this.filter_by_content_channeling(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_subscriptions.reverse())))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_subscriptions = []
            var all_subscriptions = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_subscriptions || {})))
            for(var i=0; i<this.state.pinned_subscriptions.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_subscriptions[i], all_subscriptions)
                if(obj != null) my_viewed_subscriptions.push(obj)
            }
            return this.set_objects_translations(this.filter_by_content_channeling(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_subscriptions.reverse())))))
        }
        else if(selected_option_name == this.props.app_state.loc['1207']/* 'paid' */){
            var my_paid_subscriptions = []
            var all_subscriptions = this.get_items_for_page2(page_id, selected_page)
            for(var i=0; i<all_subscriptions.length; i++){
                var object = all_subscriptions[i]
                if(object['payment'] != 0){
                    my_paid_subscriptions.push(object)
                }
            }
            return this.set_objects_translations(this.filter_by_content_channeling(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_paid_subscriptions)))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264b']/* upcoming */){
            var my_paid_subscriptions = []
            var all_subscriptions = this.get_items_for_page2(page_id, selected_page)
            var now = Math.floor(Date.now()/1000)
            var selected_e5 = this.props.app_state.selected_e5
            for(var i=0; i<all_subscriptions.length; i++){
                var object = all_subscriptions[i]
                if(object['payment'] != 0 && object['payment'] <= 60*60*24*5 && object['e5'] == selected_e5){
                    my_paid_subscriptions.push(object)
                }
                else if(parseInt(object['last_expiration_time'].toString()) >= (now-(60*60*24*5)) && object['e5'] == selected_e5){
                    my_paid_subscriptions.push(object)
                }
            }
            return this.set_objects_translations(this.filter_by_content_channeling(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_paid_subscriptions)))))
        }
        else if(selected_option_name == this.props.app_state.loc['1332f']/* 'history' */){
            var my_paid_subscriptions = []
            var all_subscriptions = this.get_items_for_page2(page_id, selected_page)
            for(var i=0; i<all_subscriptions.length; i++){
               var object = all_subscriptions[i]
                if(parseInt(object['last_expiration_time'].toString()) > 0){
                    my_paid_subscriptions.push(object)
                }
            }
            return this.set_objects_translations(this.filter_by_content_channeling(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_paid_subscriptions)))))
        }
        else {
            var my_subscriptions = []
            var all_subscriptions = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_subscriptions.length; i++){
                var post_author = all_subscriptions[i]['event'] == null ? 0 : all_subscriptions[i]['event'].returnValues.p3
                var myid = this.props.app_state.user_account_id[all_subscriptions[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_subscriptions.push(all_subscriptions[i])
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_subscriptions))))
        }
    }

    get_audio_items(all){
        var selected_option_name = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)

        var page_id = this.state.explore_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1264k']/* 'audioport' */

        if(all == 'discography'){
            return this.get_all_sorted_objects(this.props.app_state.created_audios)
        }

        if(this.state.explore_page_tags_object['i'].active != this.props.app_state.loc['1264k']/* 'audioport' */ || all != null){
            const existing = this.get_all_sorted_objects(this.props.app_state.created_audios).concat(this.props.app_state.my_playlists)

            return this.set_objects_translations(this.remove_duplicates(existing.concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_audios || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_views_and_reposts(this.filter_for_hidden_audioposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_audios = []
            var all_audios = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_audios || {})))
            for(var i=0; i<this.state.viewed_audios.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_audios[i], all_audios)
                if(obj != null) my_viewed_audios.push(obj)
            }
            return this.set_objects_translations(this.filter_for_hidden_audioposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_audios.reverse())))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_audios = []
            var all_audios = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_audios || {})))
            for(var i=0; i<this.state.pinned_audios.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_audios[i], all_audios)
                if(obj != null) my_viewed_audios.push(obj)
            }
            return this.set_objects_translations(this.filter_for_hidden_audioposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_audios.reverse())))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264l']/* 'acquired' */){
            var my_added_album_ids = this.get_stack_albums().reverse()
            var all_audios = this.get_items_for_page2(page_id, selected_page)
            var my_acquired_albums_in_stack = []
            for(var i=0; i<my_added_album_ids.length; i++){
                var obj = this.get_item_in_array2(my_added_album_ids[i], all_audios)
                if(obj != null) my_acquired_albums_in_stack.push(obj)
            }
            var my_acquired_albums = my_acquired_albums_in_stack.concat(this.props.app_state.my_acquired_audios.reverse())
            return this.set_objects_translations(this.filter_for_hidden_audioposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags((this.filter_using_searched_text(this.filter_for_blocked_accounts(my_acquired_albums)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264m']/* 'playlists' */){
            return this.props.app_state.my_playlists
        }
        else if(selected_option_name == this.props.app_state.loc['1264ag']/* 'following' */){
            var my_following_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var followed_accounts = this.props.app_state.followed_accounts.concat(primary_following)
            var my_following_reposts = this.props.app_state.posts_reposted_by_my_following['audio']
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var author_id = object['event'].returnValues.p5
                var follow_id = object['e5'] + ':' + author_id
                
                if(followed_accounts.includes(follow_id) || my_following_reposts.includes(object['e5_id'])){
                    my_following_objects.push(object)
                }
            }
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_trending_metric(this.filter_for_hidden_audioposts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_following_objects))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ah']/* 'tag-targeted' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.filter_for_hidden_audioposts(this.sort_feed_based_on_my_section_tags2(this.filter_by_content_channeling(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['c311ct']/* 'hidden 🗑️' */){
            const all_audios = this.get_items_for_page2(page_id, selected_page)
            const hidden_audioposts_ids = Object.keys(this.props.app_state.hidden_audioposts)
            const final_all_audios = all_audios.filter(function (object) {
                return (hidden_audioposts_ids.includes(object['e5_id']))
            })
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(final_all_audios))))))
        }
        else {
            var my_audios = []
            var all_audios = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_audios.length; i++){
                var audio_author = all_audios[i]['event'].returnValues.p5
                var myid = this.props.app_state.user_account_id[all_audios[i]['e5']]
                if(myid == null) myid = 1
                if(audio_author.toString() == myid.toString()){
                    my_audios.push(all_audios[i])
                }
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_audios))))))
        }
    }

    filter_for_hidden_audioposts(objects){
        const hidden = this.props.app_state.hidden_audioposts
        const hidden_audioposts_ids = Object.keys(this.props.app_state.hidden_audioposts)
        const final_all_audios = objects.filter(function (object) {
            return (!hidden_audioposts_ids.includes(object['e5_id']) || hidden[object['e5_id']]['hide_audiopost'] == false)
        })
        return final_all_audios
    }

    get_stack_albums(){
        const txs = this.props.app_state.stack_items
        var albums = []
        txs.forEach(transaction => {
            if(transaction.type == this.props.app_state.loc['2962']/* 'buy-album' */){
                var existing_bought_item = this.props.app_state.my_acquired_audios.find(e => e['e5_id'] === transaction.album['e5_id'])
                if(existing_bought_item == null){
                    albums.push(transaction.album['e5_id'])
                }
            }
        });

        return albums
    }

    get_video_items(all){
        var selected_option_name = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)

        var page_id = this.state.explore_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1264p']/* 'videoport' */

        if(all == 'discography'){
            return this.get_all_sorted_objects(this.props.app_state.created_videos)
        }
        
        if(this.state.explore_page_tags_object['i'].active != this.props.app_state.loc['1264p']/* 'videoport' */ || all != null){
            // return this.get_all_sorted_objects(this.props.app_state.created_videos)
            return this.set_objects_translations(this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.created_videos).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_videos || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_views_and_reposts(this.filter_for_hidden_videoposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_videos = []
            var all_videos = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_videos || {})))
            for(var i=0; i<this.state.viewed_videos.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_videos[i], all_videos)
                if(obj != null) my_viewed_videos.push(obj)
            }

            return this.set_objects_translations(this.filter_for_hidden_videoposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_videos.reverse())))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_videos = []
            var all_videos = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_videos || {})))
            for(var i=0; i<this.state.pinned_videos.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_videos[i], all_videos)
                if(obj != null) my_viewed_videos.push(obj)
            }

            return this.set_objects_translations(this.filter_for_hidden_videoposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_videos.reverse())))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264l']/* 'acquired' */){
            var my_added_videopost_ids = this.get_stack_videposts().reverse()
            var all_videos = this.get_items_for_page2(page_id, selected_page)
            var my_stacked_videoposts = []
            for(var i=0; i<my_added_videopost_ids.length; i++){
                var obj = this.get_item_in_array2(my_added_videopost_ids[i], all_videos)
                if(obj != null) my_stacked_videoposts.push(obj)
            }
            var my_acquired_albums = my_stacked_videoposts.concat(this.props.app_state.my_acquired_videos.reverse())

            return this.set_objects_translations(this.filter_for_hidden_videoposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags((this.filter_using_searched_text(this.filter_for_blocked_accounts(my_acquired_albums)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ag']/* 'following' */){
            var my_following_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var followed_accounts = this.props.app_state.followed_accounts.concat(primary_following)
            var my_following_reposts = this.props.app_state.posts_reposted_by_my_following['video']
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var author_id = object['event'].returnValues.p5
                var follow_id = object['e5'] + ':' + author_id
                if(followed_accounts.includes(follow_id) || my_following_reposts.includes(object['e5_id'])){
                    my_following_objects.push(object)
                }
            }
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_trending_metric(this.filter_for_hidden_videoposts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_following_objects))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ah']/* 'tag-targeted' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.filter_for_hidden_videoposts(this.sort_feed_based_on_my_section_tags2(this.filter_by_content_channeling(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264at']/* 'participated ✍' */){
            var my_participated_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var my_objects = this.props.app_state.my_objects.concat(this.props.app_state.my_objects2)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var id = object['e5'] + ':' + object['id']
                if(my_objects.includes(id)){
                    my_participated_objects.push(object)
                }
            }
            return this.set_objects_translations(this.filter_for_hidden_videoposts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_participated_objects))))))
        }
        else if(selected_option_name == this.props.app_state.loc['c311ct']/* 'hidden 🗑️' */){
            var all_videos = this.get_items_for_page2(page_id, selected_page)
            const hidden_videoposts_ids = Object.keys(this.props.app_state.hidden_videoposts)
            const final_all_videos = all_videos.filter(function (object) {
                return (hidden_videoposts_ids.includes(object['e5_id']))
            })
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(final_all_videos))))))
        }
        else {
            var my_videos = []
            var all_videos = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_videos.length; i++){
                var audio_author = all_videos[i]['event'].returnValues.p5
                var myid = this.props.app_state.user_account_id[all_videos[i]['e5']]
                if(myid == null) myid = 1
                if(audio_author.toString() == myid.toString()){
                    my_videos.push(all_videos[i])
                }
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_videos))))))
        }
    }

    filter_for_hidden_videoposts(objects){
        const hidden = this.props.app_state.hidden_videoposts
        const hidden_videoposts_ids = Object.keys(hidden)
        const final_all_videos = objects.filter(function (object) {
            return (!hidden_videoposts_ids.includes(object['e5_id']) || hidden[object['e5_id']]['hide_videopost'] == false)
        })
        return final_all_videos
    }

    get_stack_videposts(){
        const txs = this.props.app_state.stack_items
        var videoposts = []
        txs.forEach(transaction => {
            if(transaction.type == this.props.app_state.loc['a2962a']/* 'buy-video' */){
                var existing_bought_item = this.props.app_state.my_acquired_videos.find(e => e['e5_id'] === transaction.videopost['e5_id'])
                if(existing_bought_item == null){
                    videoposts.push(transaction.videopost['e5_id'])
                }
            }
        });

        return videoposts
    }

    get_nitro_items(all){
        var selected_option_name = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)

        var page_id = this.state.work_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1264s']/* 'nitro' */

        if(this.state.work_page_tags_object['i'].active != this.props.app_state.loc['1264s']/* 'nitro' */|| all != null){
            // return this.get_all_sorted_objects(this.props.app_state.created_nitros)
            return this.set_objects_translations(this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.created_nitros).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_nitros || {}))))
        }
        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_views_and_reposts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling2(this.filter_using_searched_text(this.filter_for_blocked_accounts(this.get_items_for_page2(page_id, selected_page))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_nitros = []
            var all_nitros = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_nitros || {})))
            for(var i=0; i<this.state.viewed_nitros.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_nitros[i], all_nitros)
                if(obj != null) my_viewed_nitros.push(obj)
            }
            
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling2(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_nitros.reverse())))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264t']/* 'bought' */){
            var my_bought_nitros = []
            var all_nitros = this.get_items_for_page2(page_id, selected_page)
            for(var i=0; i<all_nitros.length; i++){
                var obj = all_nitros[i]
                if(obj['bought'] == true) my_bought_nitros.push(obj)
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling2(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_bought_nitros)))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_nitros = []
            var all_nitros = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_nitros || {})))
            for(var i=0; i<this.state.pinned_nitros.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_nitros[i], all_nitros)
                if(obj != null) my_viewed_nitros.push(obj)
            }
            
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling2(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_nitros.reverse())))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264at']/* 'participated ✍' */){
            var my_participated_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var my_objects = this.props.app_state.my_objects.concat(this.props.app_state.my_objects2)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var id = object['e5'] + ':' + object['id']
                if(my_objects.includes(id)){
                    my_participated_objects.push(object)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling2(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_participated_objects)))))
        }
        else {
            var my_nitros = []
            var all_nitros = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_nitros.length; i++){
                var post_author = all_nitros[i]['event'].returnValues.p5
                var myid = this.props.app_state.user_account_id[all_nitros[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_nitros.push(all_nitros[i])
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_nitros)))))
        }
    }

    get_bill_items(all){
        var selected_option_name = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)

        var chain_posts = this.get_all_sorted_objects(this.props.app_state.created_bills)
        var socket_posts = this.get_all_sorted_objects(this.props.app_state.socket_created_bills)
        const all_bills = this.sortByAttributeDescending(chain_posts.concat(socket_posts), 'timestamp')

        if(this.state.wallet_page_tags_object['i'].active != this.props.app_state.loc['1264ai']/* bills */|| all != null){
            return all_bills
        }
        else if(selected_option_name == this.props.app_state.loc['1264ak']/* 'received' */){
            var my_received_bills = []
            var created_bills = all_bills
            for(var i=0; i<created_bills.length; i++){
                var target = created_bills[i]['target']
                var myid = this.props.app_state.user_account_id[created_bills[i]['e5']]
                if(myid == null) myid = 1
                if(target.toString() == myid.toString()){
                    my_received_bills.push(created_bills[i])
                }
            }
            return this.filter_for_blocked_accounts(my_received_bills)
        }
        else if(selected_option_name == this.props.app_state.loc['1264am']/* 'sent' */){
            var my_sent_bills = []
            var created_bills = all_bills
            for(var i=0; i<created_bills.length; i++){
                var post_author = created_bills[i]['author']
                var myid = this.props.app_state.user_account_id[created_bills[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_sent_bills.push(created_bills[i])
                }
            }
            return this.filter_for_blocked_accounts(my_sent_bills)
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_pinned_bills = []
            var created_bills = all_bills
            for(var i=0; i<this.state.pinned_bills.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_bills[i], created_bills)
                if(obj != null) my_pinned_bills.push(obj)
            }
            
            return this.filter_for_blocked_accounts(my_pinned_bills.reverse())
        }
        else if(selected_option_name == this.props.app_state.loc['1264an']/* 'reucrring' */){
            var my_recurring_bills = []
            var created_bills = all_bills
            for(var i=0; i<created_bills.length; i++){
                var recurring_enabled = created_bills[i]['ipfs'].recurring_enabled
                var target = created_bills[i]['target']
                var myid = this.props.app_state.user_account_id[created_bills[i]['e5']]
                if(myid == null) myid = 1
                if(recurring_enabled == true && target.toString() == myid.toString()){
                    my_recurring_bills.push(created_bills[i])
                }
            }
            return this.filter_for_blocked_accounts(my_recurring_bills)
        }
    }

    get_poll_items(all){
        var selected_option_name = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)

        var page_id = this.state.explore_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1264ao']/* 'polls' */

        if(this.state.explore_page_tags_object['i'].active != this.props.app_state.loc['1264ao']/* 'polls' */ || all != null){
            return this.set_objects_translations(this.remove_duplicates(this.get_all_sorted_objects(this.props.app_state.created_polls).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_polls || {}))))
        }

        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            var items = this.get_items_for_page2(page_id, selected_page)
            
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_views_and_reposts(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(items))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var my_viewed_posts = []
            var all_posts = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_polls || {})))
            for(var i=0; i<this.state.viewed_polls.length; i++){
                var obj = this.get_item_in_array(this.state.viewed_polls[i], all_posts)
                if(obj != null) my_viewed_posts.push(obj)
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_posts.reverse()))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var my_viewed_posts = []
            var all_posts = this.remove_duplicates(this.get_items_for_page2(page_id, selected_page).concat(this.get_all_sorted_objects(this.props.app_state.cached_pinns_and_viewed_objects.created_polls || {})))
            for(var i=0; i<this.state.pinned_polls.length; i++){
                var obj = this.get_item_in_array(this.state.pinned_polls[i], all_posts)
                if(obj != null) my_viewed_posts.push(obj)
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_viewed_posts.reverse()))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264ag']/* 'following' */){
            var my_following_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var followed_accounts = this.props.app_state.followed_accounts.concat(primary_following)
            // console.log('followed_accounts', followed_accounts)
            var my_following_reposts = this.props.app_state.posts_reposted_by_my_following['post']
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var author_id = object['event'].returnValues.p5
                var follow_id = object['e5'] + ':' + author_id
                
                if(followed_accounts.includes(follow_id) || my_following_reposts.includes(object['e5_id'])){
                    my_following_objects.push(object)
                }
            }
            return this.set_objects_translations(this.filter_out_delisted_objects(this.sort_feed_based_on_trending_metric(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_following_objects)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264bn']/* 'participated ✍' */){
            var my_participated_objects = []
            var all_objects = this.get_items_for_page2(page_id, selected_page)
            var my_polls = this.props.app_state.my_polls.slice().concat(this.props.app_state.my_objects)
            for(var i=0; i<all_objects.length; i++){
                var object = all_objects[i]
                var id = object['e5'] + ':' + object['id']
                if(my_polls.includes(id)){
                    my_participated_objects.push(object)
                }
            }
            return this.set_objects_translations(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_participated_objects)))))
        }
        else {
            var my_posts = []
            var all_posts = this.get_items_for_page2(page_id, selected_page)
            
            for(var i = 0; i < all_posts.length; i++){
                var post_author = all_posts[i]['event'].returnValues.p5
                var myid = this.props.app_state.user_account_id[all_posts[i]['e5']]
                if(myid == null) myid = 1
                if(post_author.toString() == myid.toString()){
                    my_posts.push(all_posts[i])
                }
            }
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(my_posts))))))
        }
    }

    get_certificate_items(all){
        var selected_option_name = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)

        var page_id = this.state.wallet_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1264bw']/* 'certificates' */

        if(this.state.wallet_page_tags_object['i'].active != this.props.app_state.loc['1264bw']/* 'certificates' */ || all != null){
            return this.set_objects_translations(this.get_all_sorted_objects(this.props.app_state.created_certificates))
        }
        
        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            var items = this.get_items_for_page2(page_id, selected_page)
            
            return this.set_objects_translations(this.set_objects_translations(this.filter_out_delisted_objects(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(items))))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1264t']/* 'bought 👩‍💻' */){
            var all_tokens = this.get_items_for_page2(page_id, selected_page)
            var main_tokens = all_tokens.filter(function (object) {
                return (object['balance'] != 0 || object['interacted'] == true)
            })
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(main_tokens))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var all_tokens = this.get_items_for_page2(page_id, selected_page)
            const viewed = this.state.viewed_certificates
            var main_tokens = all_tokens.filter(function (object) {
                return (viewed.includes(object['id']))
            })
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(main_tokens))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var all_tokens = this.get_items_for_page2(page_id, selected_page)
            const pinned = this.state.pinned_certificates
            var main_tokens = all_tokens.filter(function (object) {
                return (pinned.includes(object['id']))
            })
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(main_tokens.reverse()))))))
        }
        else {
            var all_tokens = this.get_items_for_page2(page_id, selected_page)
            const me = this.props.app_state.user_account_id
            var main_tokens = all_tokens.filter(function (object) {
                return (me[object['e5']] == object['author'])
            })
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(main_tokens))))))
        }
    }

    get_crossexchange_items(all){
        var selected_option_name = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)

        var page_id = this.state.wallet_page_tags_object['i'].active+selected_option_name
        var selected_page = this.props.app_state.loc['1264bx']/* 'cross-exchanges' */

        if(this.state.wallet_page_tags_object['i'].active != this.props.app_state.loc['1264bx']/* 'cross-exchanges' */ || all != null){
            return this.set_objects_translations(this.get_all_sorted_objects(this.props.app_state.created_crossexchanges))
        }
        
        if(selected_option_name == this.props.app_state.loc['1202']/* 'all' */){
            var items = this.get_items_for_page2(page_id, selected_page)
            
            return this.set_objects_translations(this.filter_out_delisted_objects(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(items)))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1203']/* 'viewed' */){
            var all_tokens = this.get_items_for_page2(page_id, selected_page)
            const viewed = this.state.viewed_crossexchanges
            var main_tokens = all_tokens.filter(function (object) {
                return (viewed.includes(object['id']))
            })
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(main_tokens))))))
        }
        else if(selected_option_name == this.props.app_state.loc['1222']/* 'pinned' */){
            var all_tokens = this.get_items_for_page2(page_id, selected_page)
            const pinned = this.state.pinned_crossexchanges
            var main_tokens = all_tokens.filter(function (object) {
                return (pinned.includes(object['id']))
            })
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(main_tokens.reverse()))))))
        }
        else {
            var all_tokens = this.get_items_for_page2(page_id, selected_page)
            const me = this.props.app_state.user_account_id
            var main_tokens = all_tokens.filter(function (object) {
                return (me[object['e5']] == object['author'])
            })
            return this.set_objects_translations(this.filter_by_blocked_posts(this.sort_feed_based_on_my_section_tags(this.filter_by_content_channeling(this.filter_using_searched_text(this.filter_for_blocked_accounts(main_tokens))))))
        }
    }

    get_my_direct_message_objects(){
        const messages = []
        Object.keys(this.props.app_state.direct_messages).forEach(e5_account => {
            messages.push(this.props.app_state.direct_messages[e5_account])
        });

        return messages;
    }






    get_all_sorted_objects(object){
        var all_objects = []
        for(var i=0; i<this.props.app_state.e5s['data'].length; i++){
            var e5 = this.props.app_state.e5s['data'][i]
            var e5_objects = object[e5]
            if(e5_objects != null){
                all_objects = all_objects.concat(e5_objects)
            }
        }

        return this.sortByAttributeDescending(all_objects, 'timestamp')
    }

    sortByAttributeDescending(array, attribute) {
      return array.sort((a, b) => {
          if (a[attribute] < b[attribute]) {
          return 1;
          }
          if (a[attribute] > b[attribute]) {
          return -1;
          }
          return 0;
      });
    }

    get_all_sorted_objects_mappings(object){
        var all_objects = {}
        for(var i=0; i<this.props.app_state.e5s['data'].length; i++){
            var e5 = this.props.app_state.e5s['data'][i]
            var e5_objects = object[e5]
            var all_objects_clone = structuredClone(all_objects)
            all_objects = { ...all_objects_clone, ...e5_objects}
        }

        return all_objects
    }

    get_item_in_array(id, object_array){
        var object = object_array.find(x => x['id'] === id);
        return object
    }

    get_item_in_array2(e5_id, object_array){
        var object = object_array.find(x => x['e5_id'] === e5_id);
        return object
    }

    get_items_from_array_and_pointers(all_objects, pointers){
        const objMap = new Map(all_objects.map(o => [o['e5_id'], o]));
        return pointers.map(id => objMap.get(id)).filter(Boolean);
    }

    get_items_for_page(provided_pages_objects, id, selected_page){
        const pages_objects = provided_pages_objects || this.get_pages_objects(selected_page) || []
        const searched_text = this.get_typed_text()
        
        if(searched_text != null && searched_text != '' && this.state.search_results[id] != null && this.state.search_results[id][searched_text] != null){
            // console.log('homepage', 'calling get_items_from_array_and_pointers', this.state.search_results[id][searched_text], id, searched_text)
            return this.get_items_from_array_and_pointers(pages_objects, this.state.search_results[id][searched_text])
        }else{
            // console.log('homepage', 'returning pages_objects', pages_objects.length)
            return pages_objects
        }
    }

    get_items_for_page2(id, selected_page){
        const pages_objects = this.get_pages_objects(selected_page) || []
        const searched_text = this.get_typed_text()
        
        if(searched_text != null && searched_text != '' && this.state.search_results[id] != null && this.state.search_results[id][searched_text] != null){
            // console.log('homepage', 'calling get_items_from_array_and_pointers', this.state.search_results[id][searched_text], id, searched_text)
            return this.get_items_from_array_and_pointers(pages_objects, this.state.search_results[id][searched_text])
        }else{
            // console.log('homepage', 'returning pages_objects', pages_objects.length)
            return pages_objects
        }
    }

    remove_duplicates(list){
        if(list == null) return []
        var filtered = []
        var item_mapping = {}
        list.forEach(element => {
            if(element != null && !filtered.includes(element) && item_mapping[element['e5_id']] == null){
                filtered.push(element)
                item_mapping[element['e5_id']] = element['e5_id']
            }
        });
        return filtered
    }





    filter_for_blocked_accounts(objects){
        var blocked_account_obj = this.get_all_sorted_objects(this.props.app_state.blocked_accounts)
        var blocked_accounts = []
        blocked_account_obj.forEach(account => {
            if(!blocked_accounts.includes(account['id'])){
                blocked_accounts.push(account['id'])
            }
        });
        var filtered_objects = [];
        filtered_objects = objects.filter(function (object) {
            return (!blocked_accounts.includes(object['author']))
        });

        if(this.props.app_state.masked_content != 'e'){
            return filtered_objects
        }
        return objects;
    }

    filter_using_searched_text(objects){
        return objects;
        // var return_objs = []
        // var tag_objs = []
        // var id = this.get_page_id();
        // var searched_input = this.state.page_search_data[id]
        // var searched_tags = this.state.tags_search_data[id]

        // if(searched_input == null || searched_input == '') searched_input = ''
        // if(searched_tags == null) searched_tags = []

        // var searched_string_words = searched_input.trim().split(/\s+/).filter(word => word.length >= 3)

        // objects.forEach(object => {
        //     var entered_title_text = object['ipfs'] == null ? '' : object['ipfs'].entered_title_text;
        //     if(entered_title_text == null) entered_title_text = '';
        //     var entered_symbol_text = '';
        //     if(object['id'] == 3){
        //         entered_title_text = object['e5']
        //         entered_symbol_text = this.props.app_state.loc['3078']/* END */
        //     }
        //     if(object['id'] == 5){
        //         entered_title_text = object['e5'].replace('E', '3')
        //         entered_symbol_text = this.props.app_state.loc['3079']/* SPEND */
        //     }

        //     var is_valid_video_or_audiopost = false;
        //     if(object['ipfs'] != null && object['ipfs'].videos != null){
        //         object['ipfs'].videos.forEach(video => {
        //             var video_title = video['video_title'];
        //             var video_composer = video['video_composer']
        //             if(
        //                 this.containsAllWords(video_title, searched_string_words) || 
        //                 this.containsAllWords(video_composer, searched_string_words)
        //             ){
        //                 is_valid_video_or_audiopost = true;
        //             }
        //         });
        //         if(object['ipfs'].audio_type != null && searched_string_words.includes(object['ipfs'].audio_type.toLowerCase())){
        //             is_valid_video_or_audiopost = true;
        //         }
        //     }
        //     else if(object['ipfs'] != null && object['ipfs'].songs != null){
        //         object['ipfs'].songs.forEach(song => {
        //             var song_title = song['song_title']
        //             var song_composer = song['song_composer']
        //             if(
        //                 this.containsAllWords(song_title, searched_string_words) || 
        //                 this.containsAllWords(song_composer, searched_string_words)
        //             ){
        //                 is_valid_video_or_audiopost = true;
        //             }
        //         });
        //         if(object['ipfs'].audio_type != null && searched_string_words.includes(object['ipfs'].audio_type.toLowerCase())){
        //             is_valid_video_or_audiopost = true;
        //         }
        //     }

        //     var should_ignore_object_because_anonymous = false
        //     if((this.is_post_anonymous(object) || this.should_hide_contract_info_because_private(object)) && searched_string_words.includes(object['id'].toString())){
        //         should_ignore_object_because_anonymous = true;
        //     }

        //     var object_author = object['author'] == null ? '0' : object['author']
        //     var tag_hits_data = this.check_if_object_includes_tags(object, searched_string_words)
        //     if(
        //         object['id'].toString() == (searched_input) || 
        //         object['e5_id'].toString() == (searched_input) || 
        //         entered_title_text.toLowerCase().includes(searched_input.toLowerCase()) || 
        //         this.get_searched_input_account_id(searched_input) == object_author.toString() ||
        //         entered_symbol_text.toLowerCase().includes(searched_input.toLowerCase()) ||
        //         is_valid_video_or_audiopost == true
        //     ){
        //         if(should_ignore_object_because_anonymous == false){
        //             return_objs.push(object)
        //         }
        //     }
        //     else if(tag_hits_data.return_value == true){
        //         if(should_ignore_object_because_anonymous == false){
        //             tag_objs.push({'hits':tag_hits_data.tag_count, 'object':object})
        //         }
        //     }
        // });

        // const sorted_tag_objs = this.sortByAttributeDescending(tag_objs, 'hits')
        // sorted_tag_objs.forEach(data_object => {
        //     return_objs.push(data_object['object'])
        // });

        // return return_objs
    }

    is_post_anonymous(object){
        var is_anonymous = false;
        if(object['ipfs'] != null && object['ipfs'].get_post_anonymously_tags_option != null){
            var option = this.get_selected_item2(object['ipfs'].get_post_anonymously_tags_option, 'e')
            if(option == 1){
                is_anonymous = true
            }
        }
        return is_anonymous
    }

    should_hide_contract_info_because_private(object){
        if(object['ipfs'] == null){
            return false
        }
        var should_show =  object['ipfs'].contract_type == 'personal' || object['ipfs'].contract_type == 'life';
        if(this.props.app_state.user_account_id[object['e5']] == object['author']){
            return false
        }
        return should_show
    }

    containsAllWords(text, requiredWords) {
        const lowerText = text.toLowerCase();
        if(requiredWords.length > 1){
            const matchCount = requiredWords.filter(word => lowerText.includes(word.toLowerCase())).length;
            return matchCount >= 2;
        }
        return requiredWords.some(word => lowerText.includes(word.trim().toLowerCase()));
    }

    async get_searched_input_account_id(name){
        if(!isNaN(name)) return name
        await this.props.get_account_id_from_alias(name, true)
        return (this.get_all_sorted_objects_mappings(this.props.app_state.alias_owners)[name] == null ? name : this.get_all_sorted_objects_mappings(this.props.app_state.alias_owners)[name])
    }

    check_if_object_includes_tags(object, searched_tags){
        var return_value = true
        var tag_count = 0
        var entered_title_text = object['ipfs'] == null ? null : object['ipfs'].entered_title_text.trim().split(/\s+/).filter(word => word.length >= 3);
        if(entered_title_text == null) entered_title_text = [];

        if(object['id'] == 3){
            entered_title_text.push(object['e5'])
            entered_title_text.push(this.props.app_state.loc['3078']/* END */)
        }
        if(object['id'] == 5){
            entered_title_text.push(object['e5'].replace('E', '3'))
            entered_title_text.push(this.props.app_state.loc['3079']/* SPEND */)
        }
        var obj_tags = object['ipfs'] == null ? entered_title_text : entered_title_text.concat(object['ipfs'].entered_indexing_tags)
        
        searched_tags.forEach(tag => {
            if(!obj_tags.includes(tag)){
                return_value = false;
            }else{
                tag_count++;
            }
        });
        return { return_value, tag_count };
    }

    filter_by_content_channeling(objects){
        var return_objs = []
        var content_channeling_setting = this.props.app_state.content_channeling
        var device_country = this.props.app_state.device_country
        var device_language = this.props.app_state.device_language

        objects.forEach(object => {
            var ipfs = object['ipfs'] == null ? {} : object['ipfs']
            var object_country = ipfs.device_country
            var object_content_channeling_setting = ipfs.get_content_channeling_object == null ? 3 : this.get_selected_item2(ipfs.get_content_channeling_object, 'e')
            var object_language = ipfs.device_language_setting

            if(object['id'] == 2 || object['id'] == 3 || object['id'] == 5 ){
                return_objs.push(object)
            }
       
            if(content_channeling_setting == this.props.app_state.loc['1231']/* 'local' */){
                if(device_country == object_country && object_content_channeling_setting == 1){
                    return_objs.push(object)
                }
            }
            else if(content_channeling_setting == this.props.app_state.loc['1232']/* 'language' */){
                if(device_language == object_language && object_content_channeling_setting == 2){
                    return_objs.push(object)
                }
            }
            else if(content_channeling_setting == this.props.app_state.loc['1233']/* 'international' */){
                if(object_content_channeling_setting == 3){
                    return_objs.push(object)
                }
            }
        });

        return return_objs;
    }

    filter_by_content_channeling2(objects){
        var return_objs = []
        var device_country = this.props.app_state.device_country

        objects.forEach(object => {
            var ipfs = object['ipfs']
            if(
                ipfs == null || 
                ipfs.spend_exchange_allowed_countries == null || 
                ipfs.spend_exchange_allowed_countries.includes(device_country) || 
                ipfs.spend_exchange_allowed_countries.length == 0
            ){
                return_objs.push(object)
            }
        });
        
        return return_objs
    }

    filter_by_blocked_posts(objects){
        if(this.props.app_state.disable_moderation != 'e') return objects;
        const all_blocked_objs = this.props.app_state.posts_blocked_by_me.concat(this.props.app_state.posts_blocked_by_my_following)

        const user_account_id = this.props.app_state.user_account_id
        const filtered_objects = objects.filter(function (object) {
            return (!all_blocked_objs.includes(object['e5_id']) || object['author'] == user_account_id[object['e5']])
        });

        return filtered_objects
    }

    filter_out_delisted_objects(objects){
        return objects.filter((object) => {
            return (object['ipfs']?.get_object_delisted_setting_tags_option == null || this.get_selected_item(object['ipfs'].get_object_delisted_setting_tags_option, 'e') == 'e')
        })
    }

    set_objects_translations(objects){
        const new_objects = []
        for(var i=0; i<objects.length; i++){
            const object = structuredClone(objects[i]);
            const e5_id = object['e5_id'];

            if(this.props.app_state.translation_data[e5_id] != null && object['ipfs'] != null){
                object['ipfs'].entered_title_text = this.props.app_state.translation_data[e5_id].entered_title_text || object['ipfs'].entered_title_text;

                object['ipfs'].entered_indexing_tags = this.props.app_state.translation_data[e5_id].entered_indexing_tags || object['ipfs'].entered_indexing_tags;

                if(this.props.app_state.translation_data[e5_id].entered_objects != null){
                    object['ipfs'].entered_objects.forEach((entered_object, index) => {
                        const type = entered_object['type']
                        if(type == '11'){
                            object['ipfs'].entered_objects[index]['data']['caption']['text'] = this.props.app_state.translation_data[e5_id].entered_objects[index]
                        }else{
                            object['ipfs'].entered_objects[index]['data']['text'] = this.props.app_state.translation_data[e5_id].entered_objects[index]
                        }
                    });
                }

                object['ipfs'].markdown = this.props.app_state.translation_data[e5_id].markdown || object['ipfs'].markdown;
            }
            new_objects.push(object)
        }
        return new_objects;
    }



    sort_feed_based_on_my_section_tags2(objects){
        const feed_objs = []
        const feed_objs_2 = []
        var all_tags = this.state.page == '?' ?  this.get_job_section_tags() : this.get_explore_section_tags()
        if(all_tags == null){
            all_tags = { current_tags:[], extra_tags:[] }
        }
        const section_tags = all_tags.current_tags
        const exra_tags = all_tags.extra_tags

        for(var i=0; i<objects.length; i++){
            const object = objects[i]
            if(object['ipfs'] != null){
                const other_tags = object['ipfs']['tags'] == null ? [] : object['ipfs']['tags']
                const object_tags = [].concat( object['ipfs'].entered_indexing_tags, other_tags)
                if(object['ipfs'].selected_device_city != null){
                    object_tags.push(object['ipfs'].selected_device_city)
                }
                if(object['ipfs'].device_city != null){
                    object_tags.push(object['ipfs'].device_city)
                }
                if(object['ipfs'].audio_type != null){
                    object_tags.push(object['ipfs'].audio_type)
                }
                for(var j=0; j<section_tags.length; j++){
                    if(object_tags.includes(section_tags[j])){
                        if(!feed_objs.includes(object)){
                            feed_objs.push(object)
                        }
                    }
                }
                for(var j=0; j<exra_tags.length; j++){
                    if(object_tags.includes(exra_tags[j])){
                        if(!feed_objs_2.includes(object)){
                            feed_objs_2.push(object)
                        }
                    }
                }
                // const includes = section_tags.some(r=> object_tags.includes(r))
                // if(includes == true && !feed_objs.includes(object)){
                //     feed_objs.push(object)
                // }
            }
        }

        return feed_objs.concat(feed_objs_2)
    }

    sort_feed_based_on_my_section_tags(objects){
        var feed_objs = []
        var like_tags = []

        var all_tags = this.state.page == '?' ?  this.get_job_section_tags() : this.get_explore_section_tags()
        if(all_tags == null){
            all_tags = { current_tags:[], extra_tags:[] }
        }
        const section_tags = all_tags.current_tags
        const exra_tags = all_tags.extra_tags

        if(this.props.app_state.section_tags_setting == this.props.app_state.loc['1202']/* 'all' */){
            return objects
        }

        objects.forEach(object => {
            //first add the objects with the tags i follow
            if(object['ipfs'] != null){
                var object_tags = [].concat(object['ipfs'].entered_indexing_tags)
                if(object['ipfs'].selected_device_city != null && object['ipfs'].selected_device_city != ''){
                    object_tags = [object['ipfs'].selected_device_city].concat(object_tags)
                }
                if(object['ipfs']['tags'] != null){
                    object_tags = object_tags.concat(object['ipfs']['tags'])
                }
                if(object['ipfs'].device_city != null){
                    object_tags = [object['ipfs'].device_city].concat(object_tags)
                }
                if(object['ipfs'].audio_type != null){
                    object_tags = [object['ipfs'].audio_type].concat(object_tags)
                }
                var includes = section_tags.some(r=> object_tags.includes(r))
                if(includes && !feed_objs.includes(object)){
                    feed_objs.push(object)
                    like_tags.concat(object_tags)
                }
            }
        });

        objects.forEach(object => {
            //then add the objects with the tags closely associated to the tags i follow
            if(object['ipfs'] != null){
                var object_tags = [].concat(object['ipfs'].entered_indexing_tags)
                if(object['ipfs'].selected_device_city != null && object['ipfs'].selected_device_city != ''){
                    object_tags = [object['ipfs'].selected_device_city].concat(object_tags)
                }
                if(object['ipfs']['tags'] != null){
                    object_tags = object_tags.concat(object['ipfs']['tags'])
                }
                if(object['ipfs'].device_city != null){
                    object_tags = [object['ipfs'].device_city].concat(object_tags)
                }
                if(object['ipfs'].audio_type != null){
                    object_tags = [object['ipfs'].audio_type].concat(object_tags)
                }
                var includes = like_tags.some(r=> object_tags.includes(r))
                if(includes && !feed_objs.includes(object)){
                    feed_objs.push(object)
                }
            }
        });

        objects.forEach(object => {
            //then load everything else
            if(!feed_objs.includes(object)){
                feed_objs.push(object)
            }
        });

        return feed_objs
    }

    get_job_section_tags(){
        if(this.state.job_section_tags == null){
            this.setState({job_section_tags: this.props.app_state.job_section_tags})
            return {current_tags: this.state.job_section_tags, extra_tags: []}
        }else{
            const difference = this.props.app_state.job_section_tags.filter(element => !this.state.job_section_tags.includes(element));

            return {current_tags: this.state.job_section_tags, extra_tags: difference}
        }
    }

    get_explore_section_tags(){
        if(this.state.explore_section_tags == null){
            this.setState({explore_section_tags: this.props.app_state.explore_section_tags})
            return {current_tags: this.state.explore_section_tags, extra_tags: []}
        }else{
            const difference = this.props.app_state.explore_section_tags.filter(element => !this.state.explore_section_tags.includes(element));
            return {current_tags: this.state.explore_section_tags, extra_tags: difference}
        }
    }

    reset_tags_sections(explore_section_tags, job_section_tags){
        this.setState({explore_section_tags: explore_section_tags, job_section_tags: job_section_tags})
    }

    sort_feed_based_on_views_and_reposts(objects){
        if(this.top_search_bar == null || this.top_search_bar.get_typed_text() == '') return objects;
        const unsorted_objects = []
        objects.forEach(object => {
            const e5_id = object['e5_id']
            const hits = this.props.app_state.object_view_data[e5_id] == null ? 0 : this.props.app_state.object_view_data[e5_id]['all_hits'];
            const extra_data = this.props.app_state.object_extra_data[e5_id];
            
            const reposts = extra_data != null && extra_data['repost_object_event'] != null ? extra_data['repost_object_event']['all_hits'] : 0
            const job_requests = extra_data != null && extra_data['contractor_job_request_events'] != null ? extra_data['contractor_job_request_events']['all_hits'] : 0
            const direct_purchases = extra_data != null && extra_data['direct_purchase_events'] != null ? extra_data['direct_purchase_events']['all_hits'] : 0
            const award_events = extra_data != null && extra_data['award_events'] != null ? extra_data['award_events']['all_hits'] : 0
            const purchase_events = extra_data != null && extra_data['purchase_events'] != null ? extra_data['purchase_events']['all_hits'] : 0
            const auction_bid_events = extra_data != null && extra_data['auction_bid_events'] != null ? extra_data['auction_bid_events']['all_hits'] : 0
            const storefront_order_events = extra_data != null && extra_data['storefront_order_events'] != null ? extra_data['storefront_order_events']['all_hits'] : 0
            
            const metric = hits 
            + (reposts * 3) 
            + (job_requests * 5)
            + (direct_purchases * 5)
            + (award_events * 4)
            + (purchase_events * 5)
            + (auction_bid_events * 3)
            + (storefront_order_events * 3)
            unsorted_objects.push({'object':object, 'metric':metric})
        });
        return this.sortByAttributeDescending(unsorted_objects, 'metric').map(item => item['object']);
    }

    sort_feed_based_on_trending_metric(objects){
        const unsorted_objects = []
        const get_entry_count = (selected_item, extra_data) => {
            if(extra_data == null || extra_data[selected_item] == null) return 0;
            const view_data = extra_data[selected_item]['entries']
            const sorted_view_data = this.sortByAttributeDescending(view_data, 'time')
            const filter_time = Date.now() - (1000*60*60*35)
            const upload_data_filtered = sorted_view_data.filter((trend_hit) => {
                return (trend_hit['time'] >= filter_time)
            });
            return upload_data_filtered.length;
        }
        const get_views_count = (e5_id) => {
            const extra_data = this.props.app_state.object_view_data[e5_id]
            if(extra_data == null) return 0;
            const view_data = extra_data['entries']
            const sorted_view_data = this.sortByAttributeDescending(view_data, 'time')
            const filter_time = Date.now() - (1000*60*60*35)
            const upload_data_filtered = sorted_view_data.filter((trend_hit) => {
                return (trend_hit['time'] >= filter_time)
            });
            return upload_data_filtered.length;
        }
        objects.forEach(object => {
            const e5_id = object['e5_id']
            const views = get_views_count(e5_id)
            const reposts = get_entry_count('repost_object_event', this.props.app_state.object_extra_data[e5_id])
            const awards = get_entry_count('award_events', this.props.app_state.object_extra_data[e5_id])

             const metric = views 
            + (reposts * 3) 
            + (awards * 4)
            unsorted_objects.push({'object':object, 'metric':metric})
        })
        return this.sortByAttributeDescending(unsorted_objects, 'metric').map(item => item['object']);
    }



    get_all_sorted_notifications(tag_id){
        var all_object_list = []

        if(tag_id == this.props.app_state.loc['1264c']/* 'job-notifications' */){
            var my_job_responses_notifications = this.get_all_sorted_objects_mappings(this.props.app_state.my_job_responses_notifications)

            var my_job_application_responses_notifications = this.get_all_sorted_objects_mappings(this.props.app_state.my_job_application_responses_notifications)

            for (const key in my_job_responses_notifications) {
                all_object_list.push(my_job_responses_notifications[key])
            }

            for (const key in my_job_application_responses_notifications) {
                all_object_list.push(my_job_application_responses_notifications[key])
            }
        }
        else if(tag_id == this.props.app_state.loc['1264e']/* 'contractor-notifications' */){
            var my_contractor_job_request_notifications = this.get_all_sorted_objects_mappings(this.props.app_state.my_contractor_job_request_notifications)

            for (const key in my_contractor_job_request_notifications) {
                all_object_list.push(my_contractor_job_request_notifications[key])
            }
        }
        else if(tag_id == this.props.app_state.loc['1264f']/* 'mail-notifications' */){
            var my_mail_messages_notifications = this.get_all_sorted_objects_mappings(this.props.app_state.received_mail_notifications)

            for(const key in my_mail_messages_notifications){
                all_object_list.push(my_mail_messages_notifications[key])
            }
        }
        else if(tag_id == this.props.app_state.loc['1264g']/* 'storefront-notifications' */){
            var my_store_direct_purchases_notifications = this.get_all_sorted_objects_mappings(this.props.app_state.my_store_direct_purchases_notifications)

            for (const key in my_store_direct_purchases_notifications) {
                all_object_list.push(my_store_direct_purchases_notifications[key])
            }
        }
        else if(tag_id == this.props.app_state.loc['1264h']/* 'bag-notifications' */){
            var my_bag_responses_notifications = this.get_all_sorted_objects_mappings(this.props.app_state.my_bag_responses_notifications)

            var my_bag_application_responses_notifications = this.get_all_sorted_objects_mappings(this.props.app_state.my_bag_application_responses_notifications)

            for (const key in my_bag_responses_notifications) {
                all_object_list.push(my_bag_responses_notifications[key])
            }
            for (const key in my_bag_application_responses_notifications) {
                all_object_list.push(my_bag_application_responses_notifications[key])
            }
        }
        else if(tag_id == this.props.app_state.loc['1264i']/* 'wallet-notifications' */){
            var my_token_event_notifications = this.get_all_sorted_objects_mappings(this.props.app_state.my_token_event_notifications)

            for (const key in my_token_event_notifications) {
                all_object_list.push(my_token_event_notifications[key])
            }
        }
        else if(tag_id == this.props.app_state.loc['1264d']/* 'contract-notifications' */){
            var enter_exit_accounts_notifications = this.get_all_sorted_objects_mappings(this.props.app_state.enter_exit_accounts_notifications)

            for (const key in enter_exit_accounts_notifications) {
                all_object_list.push(enter_exit_accounts_notifications[key])
            }
        }

        return this.sortByAttributeDescending(all_object_list, 'timestamp')
    }
    










    
    handleChange = (value) => {
        var obj = {0:'?', 1:'e', 2:'w'}
        this.setState({page: obj[value], is_showing_search_bar:false})
        setTimeout(() => {
            this.setState({should_push_objects_in_list_down: false})
        }, (500));
    };

    handleChange3 = (swiper) => {
        const obj = /* (this.props.screensize == 's') ? 
        {0:'m', 1:'?', 2:'e', 3:'w'} :  */
        {0:'?', 1:'e', 2:'w'}
        // console.log('render_post_list_group', 'setting page to index', swiper.activeIndex, obj[swiper.activeIndex])
        // this.setState({ page: obj[swiper.activeIndex] });
        setTimeout(() => {
            this.setState({ page: obj[swiper.activeIndex], is_showing_search_bar:false });
            setTimeout(() => {
                this.setState({should_push_objects_in_list_down: false})
            }, (500));
        }, (1 * 400));
    };

    handleChange2 = (value) => {
        var obj = {0:'?', 1:'e', 2:'w'}
        var me = this;
        setTimeout(function() {
            me.setState({page: obj[value], is_showing_search_bar:false})
            setTimeout(() => {
                me.setState({should_push_objects_in_list_down: false})
            }, (500));
        }, (1 * 400));
    };

    render_post_list_group(size, height, width, get_active_page=false){
        // if(size != 'l'){
        //     return this.render_post_list_group_if_touch_screen(size, height)
        // }
        const obj = /* (this.props.screensize == 's') ? 
        {'m':0, '?':1, 'e':2, 'w':3} : */ 
        {'?':0, 'e':1, 'w':2}

        const pos = obj[this.state.page];
        // console.log('render_post_list_group', 'pos', pos, this.state.page)
        var subtract = 0/* 65 */
        var h = (this.state.search_visible && this.is_page_valid()) ? height-subtract : height
        var subtract2 = this.should_show_line() == true ? 10 : 0
        h -= subtract2;
        if(size == 'm') h-=4;

        const render_active_page = () => {
            // if(this.state.view_map == true){
            //     return this.render_post_list_group2(size, 'm', this.work_list_section, h)
            // }
            // if(this.props.is_minimalist_mode_enabled()){
            //     return(
            //         <div>
            //             <Swiper
            //                 initialSlide={pos}
            //                 onSwiper={(swiper) => { this.swiper = swiper; }}
            //                 onSlideChange={this.handleChange3}
            //                 style={{ width: '100%' }}>
            //                     {/* {this.props.app_state.has_wallet_been_set == true && this.props.screensize == 's' && (
            //                         <SwiperSlide key={'m'}>
            //                             {this.render_post_list_group2(size, 'm', this.work_list_section, h)}
            //                         </SwiperSlide>
            //                     )} */}
            //                     <SwiperSlide key={'?'}>
            //                         {this.render_post_list_group2(size, '?', this.work_list_section, h)}
            //                     </SwiperSlide>
            //                     <SwiperSlide key={'e'}>
            //                         {this.render_post_list_group2(size, 'e', this.explore_list_section, h)}
            //                     </SwiperSlide>
            //                     <SwiperSlide key={'w'}>
            //                         {this.render_post_list_group2(size, 'w', this.wallet_list_section, h)}
            //                     </SwiperSlide>
            //             </Swiper>
            //         </div>
            //     )
            // }
            if(this.props.screensize == 's'){
                return(
                    <div>
                        <Swiper
                            initialSlide={pos}
                            onSwiper={(swiper) => { this.swiper = swiper; }}
                            onSlideChange={this.handleChange3}
                            style={{ width: '100%' }}>
                                {/* <SwiperSlide key={'m'}>
                                    {this.render_post_list_group2(size, 'm', this.work_list_section, h)}
                                </SwiperSlide> */}
                                <SwiperSlide key={'?'}>
                                    {this.render_post_list_group2(size, '?', this.work_list_section, h)}
                                </SwiperSlide>
                                <SwiperSlide key={'e'}>
                                    {this.render_post_list_group2(size, 'e', this.explore_list_section, h)}
                                </SwiperSlide>
                                <SwiperSlide key={'w'}>
                                    {this.render_post_list_group2(size, 'w', this.wallet_list_section, h)}
                                </SwiperSlide>
                        </Swiper>
                    </div>
                )
            }
            return(
                <div>
                    {pos == 0 && (
                        <div key={'?'}>
                            {this.render_post_list_group2(size, '?', this.work_list_section, h)}
                        </div>
                    )}
                    {pos == 1 && (
                        <div key={'e'}>
                            {this.render_post_list_group2(size, 'e', this.explore_list_section, h)}
                        </div>
                    )}
                    {pos == 2 && (
                        <div key={'w'}>
                            {this.render_post_list_group2(size, 'w', this.wallet_list_section, h)}
                        </div>
                    )}
                </div>
            )
        }

        if(get_active_page == true){
            return(
                <div>
                    {render_active_page()}
                </div>
            )
        }
        if(this.props.screensize == 's'){
            return(
                <div>
                    {this.render_space_if_first_item()}
                    {this.render_line_if_enabled()}
                    {this.render_search_tags_views(width)}
                </div>
                
            )
        }
        if(this.props.screensize == 'm'){
            var x = 50;
            if(this.props.app_state.rounded_edges == this.props.app_state.loc['1593lj']/* 'rounded' */){
                x += 6;
            }
            x += this.get_additional_height()

            return(
                <div>
                    {this.render_line_if_enabled()}
                    <div style={{'position': 'relative'}}>
                        <div style={{'width':'100%', 'height':'100%','z-index':'0', 'position': 'absolute'}}>
                            {render_active_page()}
                        </div>
                        <div style={{'width':'100%', 'z-index':'2', 'position': 'absolute', marginTop:x, pointerEvents: 'none',}}>
                            {this.render_search_tags_views(width)}
                        </div>
                    </div>
                </div>
            )
        }
        
        return(
            <div>
                {this.render_line_if_enabled()}
                <div style={{'position': 'relative'}}>
                    <div style={{'width':'100%', 'height':'100%','z-index':'0', 'position': 'absolute'}}>
                        {render_active_page()}
                    </div>
                    <div style={{'width':'100%', 'z-index':'2', 'position': 'absolute', 'margin':'0px 0px 0px 0px', pointerEvents: 'none',}}>
                        {this.render_search_tags_views(width)}
                    </div>
                </div>
            </div>
        )
        
    }

    is_swiping_enabled(){
        const page = this.state.page
        if(page == '?'){
            const selected_item = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)
            if(selected_item == this.props.app_state.loc['1264bq']/* job-map 🗺️ */ || selected_item == this.props.app_state.loc['1264br']/* contractor-map 🗺️ */){
                return false
            }
            else{
                return true
            }
        }
        else{
            return true
        }
    }

    // render_post_list_group_if_touch_screen(size, height){
    //     var obj = {'?':0, 'e':1, 'w':2}
    //     var pos = obj[this.state.page];
    //     var subtract = size == 'm' ? 60 : 60
    //     var h = (this.state.search_visible && this.is_page_valid()) ? height-subtract : height+2
    //     var subtract2 = this.should_show_line() == true ? 10 : 0
    //     h -= subtract2;
    //     if(size == 'm') h-= 4
    //     return(
    //         <div>
    //             {this.render_line_if_enabled()}
    //             {this.render_search_tags_views()}
    //             <ViewPager tag="main">
    //                 <Frame className="frame">
    //                     <Track swipe={this.is_swiping_enabled()} ref={c => this.track = c} viewsToShow={1} currentView={pos} onViewChange={(e) => this.handleChange2(e)} className="track">
    //                         <View className="view">
    //                             <div>
    //                                 {this.render_post_list_group2(size, '?', this.work_list_section, h)}
    //                             </div>
    //                         </View>
    //                         <View className="view">
    //                             <div>
    //                                 {this.render_post_list_group2(size, 'e', this.explore_list_section, h)}
    //                             </div>
    //                         </View>
    //                         <View className="view">
    //                             <div>
    //                                 {this.render_post_list_group2(size, 'w', this.wallet_list_section, h)}
    //                             </div>
    //                         </View>
    //                     </Track>
    //                 </Frame>
    //             </ViewPager>
    //         </div>
    //     )
        
    // }

    should_show_line(){
        var beacon_node_enabled = this.props.app_state.beacon_node_enabled
        var line_setting = this.props.app_state.line_setting
        if(beacon_node_enabled == true && line_setting == true){
            return true
        }
        return false
    }

    render_line_if_enabled(){
        if(this.should_show_line()){
            var data = this.props.app_state.beacon_data['color_metrics']
            var g = data['g'] == null ? 0 : data['g']
            var r = data['r'] == null ? 0 : data['r']
            var b = data['b'] == null ? 0 : data['b']
            var y = data['y'] == null ? 0 : data['y']
            var p = data['p'] == null ? 0 : data['p']
            var o = data['o'] == null ? 0 : data['o']

            var total = g+r+b+y+p+o
            if(total > 0){
                var arr = [
                    {'c':'g', 'v':((g*100)/total)},
                    {'c':'r', 'v':((r*100)/total)},
                    {'c':'b', 'v':((b*100)/total)},
                    {'c':'y', 'v':((y*100)/total)},
                    {'c':'p', 'v':((p*100)/total)},
                    {'c':'o', 'v':((o*100)/total)},
                ]
                var sorted = this.sortByAttributeDescending(arr, 'v')
                return(
                    <div>
                        <div style={{ height: 3, 'border-radius': '5px', 'box-shadow': '0px 0px 2px 1px '+this.props.theme['bar_shadow'], 'margin': '5px 15px 5px 15px' }}>
                            <div className="progress" style={{ height: 3, 'background-color': this.props.theme['linebar_background_color'] }}>
                                {sorted.map((item, index) => (
                                    <div className="progress-bar" role="progressbar" style={{ width: item['v']+'%', 'background-image': 'none','background-color': this.get_color_item(item['c']), 'border-radius': '0px 0px 0px 0px' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            }
        }
    }

    get_color_item(c){
        var obj = {
            'g':this.props.get_theme_data(this.props.app_state.loc['2741']/* green */)['chart_color'], 
            'r':this.props.get_theme_data(this.props.app_state.loc['3057']/* 'red' */)['chart_color'], 
            'b':this.props.get_theme_data(this.props.app_state.loc['3059']/* 'blue' */)['chart_color'], 
            'y':this.props.get_theme_data(this.props.app_state.loc['3061']/* 'yellow' */)['chart_color'], 
            'p':this.props.get_theme_data(this.props.app_state.loc['3063']/* 'pink' */)['chart_color'], 
            'o':this.props.get_theme_data(this.props.app_state.loc['3065']/* 'orange' */)['chart_color']
        }
        
        var arr = [
            this.props.app_state.loc['3056']/* 'light-green' */, 
            this.props.app_state.loc['3058']/* 'light-red' */, 
            this.props.app_state.loc['3060']/* 'light-blue' */, 
            this.props.app_state.loc['3062']/* 'light-yellow' */, 
            this.props.app_state.loc['3064']/* 'light-pink' */, 
            this.props.app_state.loc['3066']/* 'light-orange' */,
            this.props.app_state.loc['1417']/* 'light' */
        ]
        if(arr.includes(this.props.theme['name']) || (this.props.theme['name'] == this.props.app_state.loc['1593a']/* 'auto' */ && this.props.theme['markdown_theme'] == 'light')){
            obj = {
                'g':this.props.get_theme_data(this.props.app_state.loc['3056']/* 'light-green' */)['chart_color'], 
                'r':this.props.get_theme_data(this.props.app_state.loc['3058']/* 'light-red' */)['chart_color'], 
                'b':this.props.get_theme_data(this.props.app_state.loc['3060']/* 'light-blue' */)['chart_color'], 
                'y':this.props.get_theme_data(this.props.app_state.loc['3062']/* 'light-yellow' */)['chart_color'], 
                'p':this.props.get_theme_data(this.props.app_state.loc['3064']/* 'light-pink' */)['chart_color'], 
                'o':this.props.get_theme_data(this.props.app_state.loc['3066']/* 'light-orange' */)['chart_color']
            }
        }
        return obj[c]
    }

    get_additional_height(){
        let x = 0
        if(this.state.search_visible && this.is_page_valid()){
            if(this.state.should_push_objects_in_list_down == true){
                x += 58
                if(this.props.app_state.rounded_edges == this.props.app_state.loc['1593lj']/* 'rounded' */){
                    x += 7
                }
            }
        }
        if(this.should_show_line()){
            x += 15
        }

        return x
    }

    render_search_tags_views(width){
        if(this.state.search_visible && this.is_page_valid()){
            return(
                <div>
                    <HomepageSearchbar ref={(el) => (this.top_search_bar = el)}  app_state={this.props.app_state} theme={this.props.theme} get_page_id={this.get_page_id.bind(this)} search_current_objects={this.search_current_objects.bind(this)} search_string={this.search_string.bind(this)} reset_current_objects={this.reset_current_objects.bind(this)} when_search_button_tapped={this.when_search_button_tapped.bind(this)} size={this.props.screensize} is_showing_search_bar={this.state.is_showing_search_bar} show_search_bar={this.show_search_bar.bind(this)} should_push_search_to_right={this.should_push_search_to_right()} width={width}
                    />
                </div>
            )
        }
    }

    show_search_bar(value){
        if(this.last_switch_in_search_bar != null && Date.now() - this.last_switch_in_search_bar < 3200){
            return;
        }
        this.last_switch_in_search_bar = Date.now()
        this.setState({is_showing_search_bar: value})
        setTimeout(() => {
            this.setState({should_push_objects_in_list_down: value})
        }, (500));
    }

    render_space_if_first_item(){
        const orientation = this.props.app_state.homepage_tags_position
        if(this.props.screensize == 's' && orientation == this.props.app_state.loc['1593k']/* top */){
            const x = this.props.app_state.rounded_edges == this.props.app_state.loc['1593lj']/* 'rounded' */ ? 52 : 45
            return(
                <div style={{height: x}}/>
            )
        }
    }

    should_push_search_to_right(){
        if(this.state.page == 'w'){
            var selected_item = this.state.wallet_page_tags_object['i'].active
            if(
                selected_item == this.props.app_state.loc['1218']/* 'ends ☝️' */ || 
                selected_item == this.props.app_state.loc['1219']/* 'spends 🫰' */
            ){
                return true
            }
            else return false
        }
        return false;
    }

    is_page_valid(){
        // if(this.props.app_state.my_preferred_nitro == '') return false;
        if(this.state.page == 'm'){
            return false
        }else
        if(this.state.page == '?'){
            var selected_item = this.state.work_page_tags_object['i'].active
            var selected_tag = this.get_selected_item(this.state.work_page_tags_object, selected_item)
            if(selected_item == 'e' || selected_tag == this.props.app_state.loc['1264bo']/* 'direct-message 💬' */ || selected_tag == this.props.app_state.loc['1593kn']/* 'calls ☎️' */){
                return false
            }
            else return true
        }
        else if(this.state.page == 'e'){
            var selected_item = this.state.explore_page_tags_object['i'].active
            if(selected_item == 'e' || selected_item == this.props.app_state.loc['1212']/* 'e.E5s' */ /* || selected_item == this.props.app_state.loc['1216'] *//* 'e.bags' */){
                return false
            }
            else return true
        }
        else{
            //wallet
            var selected_item = this.state.wallet_page_tags_object['i'].active
            if(
                selected_item == this.props.app_state.loc['1218']/* 'ends ☝️' */ || 
                selected_item == this.props.app_state.loc['1219']/* 'spends 🫰' */ || 
                selected_item == this.props.app_state.loc['1264bw']/* 'certificates' */ ||
                selected_item == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */
            ){
                return true
            }
            else return false
        }
    }

    get_typed_text(){
        var id = this.get_page_id()
        var searched_data = this.state.page_search_data[id]
        if(searched_data == null){
            return ''
        }
        return searched_data
    }

    // when_tag_input_field_changed = (text) => {
    //     const id = this.get_page_id()//postsall ♾️
    //     const searched_data_clone = structuredClone(this.state.page_search_data)
    //     searched_data_clone[id] = text
    //     this.setState({page_search_data: searched_data_clone})
    //     console.log('homepage', 'set typed tag:', searched_data_clone)
        
    //     if(text == ''){
    //         this.when_search_button_tapped('')
    //     }else{
    //         var me = this;
    //         setTimeout(function() {
    //             const typed_word = me.get_typed_text();
    //             if(typed_word == text){
    //                 console.log('homepage', 'searching:', text)
    //                 me.search_current_objects(id, text)
    //             }
    //         }, (1 * 800));
            
    //     }
    // }

    search_string(){
        var typed_word = this.get_typed_text().trim();
        if(typed_word != ''){
            this.render_top_notification(this.props.app_state.loc['1264ar']/* 'Searching...' */, 1300)
        }
        if(this.search_time == null){
            this.search_time = 0 
        }

        if(typed_word != ''){
            var id = this.get_page_id()
            const searched_texts_clone = structuredClone(this.state.searched_texts)
            const selected_page = this.get_selected_page()
            if(searched_texts_clone[selected_page] == null){
                searched_texts_clone[selected_page] = {}
            }
            searched_texts_clone[selected_page][id] = typed_word
            this.setState({searched_texts: searched_texts_clone})
        }

        if((Date.now() - this.search_time) > (1530)){
            this.when_search_button_tapped(typed_word)
            this.search_time = Date.now()
        }
    }

    search_current_objects = async (id, text, searched_data_clone) => {
        this.setState({page_search_data: searched_data_clone})
        const indexed_objects = await this.props.filter_using_searched_text(this.get_pages_objects(this.get_selected_page()), text)
        const search_results_clone = structuredClone(this.state.search_results)
        if(search_results_clone[id] == null){
            search_results_clone[id] = {}
        }
        search_results_clone[id][text] = indexed_objects
        this.setState({search_results: search_results_clone})
    }

    reset_current_objects(searched_data_clone){
        this.setState({page_search_data: searched_data_clone})
    }

    start_update_search(selected_page){
        if(this.state.searched_texts[selected_page] != null){
            const searched_page_ids = Object.keys(this.state.searched_texts[selected_page])
            searched_page_ids.forEach(searched_page_id => {
                this.update_search(selected_page, searched_page_id, this.state.searched_texts[selected_page][searched_page_id])
            });
        }
        if(selected_page == this.props.app_state.loc['1264k']/* 'audioport' */ || selected_page == this.props.app_state.loc['1264p']/* 'videoport' */|| selected_page == this.props.app_state.loc['1215']/* 'storefront' */){
            if(this.state.similar_posts[selected_page] != null){
                const viewed_page_ids = Object.keys(this.state.similar_posts[selected_page])
                viewed_page_ids.forEach(viewed_page_id => {
                    this.update_audio_video_recommended_items(selected_page, viewed_page_id)
                });
            }
        }
    }

    update_search = async (selected_page, id, text) => {
        const indexed_objects = await this.props.filter_using_searched_text(this.get_pages_objects(selected_page), text)
        const search_results_clone = structuredClone(this.state.search_results)
        if(search_results_clone[id] == null){
            search_results_clone[id] = {}
        }
        search_results_clone[id][text] = indexed_objects
        this.setState({search_results: search_results_clone})
    }

    update_audio_video_recommended_items = async (selected_page, id) => {
        const focused_objects = this.get_pages_objects(selected_page)
        const id_object = this.get_item_in_array2(id, focused_objects)
        const indexed_objects = await this.props.get_similar_posts(focused_objects, id_object)
        const similar_posts_clone = structuredClone(this.state.similar_posts)
        similar_posts_clone[id] = indexed_objects
        this.setState({similar_posts: similar_posts_clone})
    }

    get_pages_objects(selected_page){
        if(selected_page == this.props.app_state.loc['1196']/* 'jobs' */){
            var chain_jobs = this.get_all_sorted_objects(this.props.app_state.created_jobs)
            var socket_jobs = this.get_all_sorted_objects(this.props.app_state.socket_created_jobs)
            const all_jobs = this.sortByAttributeDescending(chain_jobs.concat(socket_jobs), 'timestamp')
            return all_jobs
        }
        else if(selected_page == this.props.app_state.loc['1197']/* 'contracts' */){
            return this.get_all_sorted_objects(this.props.app_state.created_contracts)
        }
        else if(selected_page == this.props.app_state.loc['1198']/* 'contractors' */){
            return this.get_all_sorted_objects(this.props.app_state.created_contractors)
        }
        else if(selected_page == this.props.app_state.loc['1199']/* 'proposals' */){
            return this.get_all_sorted_objects(this.props.app_state.my_proposals)
        }
        else if(selected_page == this.props.app_state.loc['1200']/* 'subscriptions' */){
            return this.get_all_sorted_objects(this.props.app_state.created_subscriptions)
        }
        else if(selected_page == this.props.app_state.loc['1213']/* 'posts' */){
            var chain_posts = this.get_all_sorted_objects(this.props.app_state.created_posts)
            var socket_posts = this.get_all_sorted_objects(this.props.app_state.socket_created_posts)
            const all_posts = this.sortByAttributeDescending(chain_posts.concat(socket_posts), 'timestamp')
            return all_posts
        }
        else if(selected_page == this.props.app_state.loc['1214']/* 'channels' */){
            return this.get_all_sorted_objects(this.props.app_state.created_channels)
        }
        else if(selected_page == this.props.app_state.loc['1215']/* 'storefront' */){
            return this.get_all_sorted_objects(this.props.app_state.created_stores)
        }
        else if(selected_page == this.props.app_state.loc['1216']/* 'bags' */){
            var chain_bags = this.get_all_sorted_objects(this.props.app_state.created_bags)
            var socket_bags = this.get_all_sorted_objects(this.props.app_state.socket_created_bags)
            const all_posts = this.sortByAttributeDescending(chain_bags.concat(socket_bags), 'timestamp')
            return all_posts
        }
        else if(selected_page == this.props.app_state.loc['1218']/* 'ends' */){
            return this.get_all_sorted_objects(this.props.app_state.created_tokens)
        }
        else if(selected_page == this.props.app_state.loc['1219']/* 'spends' */){
            return this.get_all_sorted_objects(this.props.app_state.created_tokens)
        }
        else if(selected_page == this.props.app_state.loc['1264k']/* 'audioport' */){
            return this.get_all_sorted_objects(this.props.app_state.created_audios)
        }
        else if(selected_page == this.props.app_state.loc['1264p']/* 'videoport' */){
            return this.get_all_sorted_objects(this.props.app_state.created_videos)
        }
        else if(selected_page == this.props.app_state.loc['1264s']/* 'nitro' */){
            return this.get_all_sorted_objects(this.props.app_state.created_nitros)
        }
        else if(selected_page == this.props.app_state.loc['1264ai']/* bills */){
            var chain_posts = this.get_all_sorted_objects(this.props.app_state.created_bills)
            var socket_posts = this.get_all_sorted_objects(this.props.app_state.socket_created_bills)
            const all_bills = this.sortByAttributeDescending(chain_posts.concat(socket_posts), 'timestamp')
            return all_bills
        }
        else if(selected_page == this.props.app_state.loc['1201']/* 'mail' */){
            return this.get_all_mail()
        }
        else if(selected_page == this.props.app_state.loc['1264ao']/* 'polls' */){
            return this.get_all_sorted_objects(this.props.app_state.created_polls)
        }
        else if(selected_page == this.props.app_state.loc['1264bw']/* 'certificates' */){
            return this.get_all_sorted_objects(this.props.app_state.created_certificates)
        }
        else if(selected_page == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
            return this.get_all_sorted_objects(this.props.app_state.created_crossexchanges)
        }
        
    }







    render_post_list_group2(size, p, list_section, h){
        var id = this.get_page_id()
        var searched_data = this.state.page_search_data[id]
        return(
            <PostListSection ref={list_section} size={size} height={h} width={this.props.width} page={p} work_page_tags_object={this.state.work_page_tags_object} explore_page_tags_object={this.state.explore_page_tags_object} wallet_page_tags_object={this.state.wallet_page_tags_object} app_state={this.props.app_state} notify={this.render_top_notification.bind(this)} additional_height={this.get_additional_height()}
            show_search_bar={this.show_search_bar.bind(this)}
            
            when_ether_object_clicked={this.when_ether_object_clicked.bind(this)} when_spends_object_clicked={this.when_spends_object_clicked.bind(this)} when_ends_object_clicked={this.when_ends_object_clicked.bind(this)} when_E5_item_clicked={this.when_E5_item_clicked.bind(this)} when_job_post_item_clicked={this.when_job_post_item_clicked.bind(this)} when_contract_item_clicked={this.when_contract_item_clicked.bind(this)} when_subscription_item_clicked={this.when_subscription_item_clicked.bind(this)} when_post_item_clicked={this.when_post_item_clicked.bind(this)} when_channel_item_clicked={this.when_channel_item_clicked.bind(this)} when_proposal_item_clicked={this.when_proposal_item_clicked.bind(this)} when_mail_item_clicked={this.when_mail_item_clicked.bind(this)} when_storefront_post_item_clicked={this.when_storefront_post_item_clicked.bind(this)} when_bag_post_item_clicked={this.when_bag_post_item_clicked.bind(this)} when_contractor_post_item_clicked={this.when_contractor_post_item_clicked.bind(this)} when_audio_item_clicked={this.when_audio_item_clicked.bind(this)} when_video_item_clicked={this.when_video_item_clicked.bind(this)} when_nitro_item_clicked={this.when_nitro_item_clicked.bind(this)} when_bill_item_clicked={this.when_bill_item_clicked.bind(this)} when_poll_item_clicked={this.when_poll_item_clicked.bind(this)} when_direct_message_object_item_clicked={this.when_direct_message_object_item_clicked.bind(this)} when_certificate_object_clicked={this.when_certificate_object_clicked.bind(this)} when_crossexchange_object_clicked={this.when_crossexchange_object_clicked.bind(this)}

            theme={this.props.theme} fetch_objects_data={this.props.fetch_objects_data.bind(this)} when_view_image_clicked={this.when_view_image_clicked.bind(this)}
            
            viewed_posts={this.state.viewed_posts} viewed_channels={this.state.viewed_channels} viewed_jobs={this.state.viewed_jobs} viewed_contracts={this.state.viewed_contracts} viewed_subscriptions={this.state.viewed_subscriptions} viewed_proposals={this.state.viewed_proposals} viewed_stores={this.state.viewed_stores} viewed_bags={this.state.viewed_bags} viewed_contractors={this.state.viewed_contractors} viewed_audios={this.state.viewed_audios} viewed_videos={this.state.viewed_videos} viewed_nitros={this.state.viewed_nitros} viewed_polls={this.state.viewed_polls} viewed_certificates={this.state.viewed_certificates} viewed_crossexchanges={this.state.viewed_crossexchanges}

            get_contract_items={this.get_contract_items.bind(this)} get_bag_items={this.get_bag_items.bind(this)} get_channel_items={this.get_channel_items.bind(this)} get_contractor_items={this.get_contractor_items.bind(this)} get_exchange_tokens={this.get_exchange_tokens.bind(this)} get_job_items={this.get_job_items.bind(this)} get_mail_items={this.get_mail_items.bind(this)} get_post_items={this.get_post_items.bind(this)} get_proposal_items={this.get_proposal_items.bind(this)} get_storefront_items={this.get_storefront_items.bind(this)} get_subscription_items={this.get_subscription_items.bind(this)} get_e5_data={this.get_e5_data.bind(this)} set_page_scroll={this.set_page_scroll.bind(this)} select_deselect_tag={this.select_deselect_tag.bind(this)} get_searched_account_data={this.props.get_searched_account_data.bind(this)} when_searched_account_clicked={this.props.when_searched_account_clicked.bind(this)} get_audio_items={this.get_audio_items.bind(this)} get_video_items={this.get_video_items.bind(this)} get_nitro_items={this.get_nitro_items.bind(this)} get_bill_items={this.get_bill_items.bind(this)} get_poll_items={this.get_poll_items.bind(this)} get_certificate_items={this.get_certificate_items.bind(this)} get_crossexchange_items={this.get_crossexchange_items.bind(this)}

            show_post_item_preview_with_subscription={this.show_post_item_preview_with_subscription.bind(this)}
            get_all_sorted_notifications={this.get_all_sorted_notifications.bind(this)} open_object_in_homepage={this.open_object_in_homepage.bind(this)} view_number={this.props.view_number.bind(this)}

            show_pay_upcoming_subscriptions_bottomsheet={this.props.show_pay_upcoming_subscriptions_bottomsheet.bind(this)}

            when_coin_object_clicked={this.when_coin_object_clicked.bind(this)} when_playlist_selected={this.when_playlist_selected.bind(this)} get_my_entire_public_key={this.props.get_my_entire_public_key.bind(this)}

            get_searched_account_data_trimmed={this.props.get_searched_account_data_trimmed.bind(this)} when_link_object_clicked={this.props.when_link_object_clicked.bind(this)} play_album_from_list_section={this.play_album_from_list_section.bind(this)} play_videopost_from_list_section={this.play_videopost_from_list_section.bind(this)}
            show_dialog_bottomsheet={this.props.show_dialog_bottomsheet.bind(this)}

            current_search={searched_data} play_song_in_playlist={this.props.play_song_in_playlist.bind(this)} play_song={this.props.play_song.bind(this)} get_page_id={this.get_page_id.bind(this)} play_video={this.props.play_video.bind(this)} play_song_from_list_section={this.play_song_from_list_section.bind(this)} play_video_from_list_section={this.play_video_from_list_section.bind(this)} fetch_uploaded_data_from_ipfs={this.props.fetch_uploaded_data_from_ipfs.bind(this)}

            get_spend_token_items={this.get_spend_token_items.bind(this)} get_end_token_items={this.get_end_token_items.bind(this)} update_scroll_position2={this.update_scroll_position2.bind(this)}

            set_page_refresh_feed_tapped_data={this.set_page_refresh_feed_tapped_data.bind(this)}
            current_load_time={this.state.current_load_time} show_view_call_interface={this.props.show_view_call_interface.bind(this)} set_watched_account_id={this.props.set_watched_account_id.bind(this)} get_account_id_from_alias={this.props.get_account_id_from_alias.bind(this)} set_contextual_transfer_identifier={this.props.set_contextual_transfer_identifier.bind(this)}

            get_searched_tag_price_data_for_search={this.props.get_searched_tag_price_data_for_search.bind(this)} viewed_items_data={this.state.viewed_items_data} page_search_data={this.state.page_search_data} set_page_objects_that_should_be_in_focus={this.props.set_page_objects_that_should_be_in_focus.bind(this)} perform_itransfer_search={this.props.perform_itransfer_search.bind(this)} load_objects={this.props.load_objects.bind(this)} is_minimalist_mode_enabled={this.props.is_minimalist_mode_enabled.bind(this)}

            
            />
        )
    }

    when_direct_message_object_item_clicked(object, ignore_set_details_data){
        this.setState({selected_direct_message_item: object['convo_id']})
        this.add_to_tab(object['convo_id'], object['convo_id'], '?', this.props.app_state.loc['1264bo']/* 'direct-message 💬' */)
        if(ignore_set_details_data == null){
            this.set_detail_data();
        }
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_direct_messages_read_receipts(object)
        this.props.reload_all_messages(object, true)
        this.props.set_audio_pip_opacity_because_of_inactivity()

        setTimeout(() => {
            this.reset_chat_scroll_position()
        }, (1 * 1000));
    }

    async when_ether_object_clicked(index, id, e5){
        this.setState({selected_ether_item: id})
        this.add_to_tab(this.props.app_state.e5s[e5].token, id, 'w', this.props.app_state.loc['1217']/* 'ethers ⚗️' */, this.props.app_state.e5s[e5].ether_image)
        this.set_detail_data()
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.get_wallet_data_for_specific_e5(e5, true)
        this.props.set_audio_pip_opacity_because_of_inactivity()

        this.props.get_token_chart_data(this.props.app_state.e5s[e5].token)
        this.props.get_ether_gas_usage_chart_data(this.props.app_state.e5s[e5].token)
        await this.props.emit_view_object_event(id)
        await this.props.fetch_and_set_loaded_object_views([id], '')
    }

    async when_coin_object_clicked(item, item_object){
        this.setState({selected_coin_item: item})
        this.set_detail_data()
        this.add_to_tab(item_object['symbol'], item, 'w', this.props.app_state.loc['1264j']/* 'coins 🪙' */, this.props.app_state.coins[item]['image'])
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        const data = this.props.app_state.coin_data[item_object['symbol']] || {}
        if(this.props.app_state.has_wallet_been_set == true && data['address'] != null && this.is_address_set(data['address'])){
            this.props.update_coin_balances(item_object['symbol'], false, true)
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
        this.props.get_token_chart_data(item_object['symbol'])
        await this.props.emit_view_object_event(item)
        await this.props.fetch_and_set_loaded_object_views([item], '')
    }

    is_address_set(address){
        // return true
        var default_addresses = this.props.app_state.default_addresses
        if(default_addresses.includes(address)){
            return false
        }
        return true;
    }

    record_viewed_item(e5_id){
        var viewed_objects_clone = this.state.viewed_objects.slice()
        var pos = viewed_objects_clone.indexOf(e5_id)
        if(pos == -1){
            viewed_objects_clone.push(e5_id)
            this.setState({viewed_objects: viewed_objects_clone})
            this.update_cookies()
        }
        this.props.set_details_focused_item(e5_id)
    }

    async when_ends_object_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_end_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data();
        var viewed_tokens_clone = this.state.viewed_tokens.slice()
        var pos = viewed_tokens_clone.indexOf(id)
        if(pos == -1){
            viewed_tokens_clone.push(id)
            this.setState({viewed_tokens: viewed_tokens_clone})
            this.update_cookies()
        }
        
        this.reset_post_detail_object()
        const image = id == 3 ? object['img'] : object['ipfs'].token_image
        this.add_to_tab(id+e5, id, 'w', this.props.app_state.loc['1218']/* 'ends' */, image)
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        // this.props.show_loader_for_object_events(id, e5, true)
        await this.props.load_extra_token_data(object)
        await this.props.get_objects_showcased_certificates(object)
        this.props.set_audio_pip_opacity_because_of_inactivity()
        
        // await this.props.get_exchange_event_data(id, e5)
        // await this.props.get_moderator_event_data(id, e5)
        // this.props.show_loader_for_object_events(id, e5, false)

        await this.props.load_exchanges_royalty_event_data(id, e5)
        await this.props.load_exchanges_royalty_payout_event_data(id, e5)
        this.props.emit_view_object_event(id+e5)
        this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    async when_spends_object_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_spend_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data();
        var viewed_tokens_clone = this.state.viewed_tokens.slice()
        var pos = viewed_tokens_clone.indexOf(id)
        if(pos == -1){
            viewed_tokens_clone.push(id)
            this.setState({viewed_tokens: viewed_tokens_clone})
            this.update_cookies()
        }
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        const image = id == 5 ? object['img'] : object['ipfs'].token_image
        this.add_to_tab(id+e5, id, 'w', this.props.app_state.loc['1219']/* 'spends' */, image)
        this.reset_post_detail_object()

        // this.props.show_loader_for_object_events(id, e5, true)
        await this.props.load_extra_token_data(object)
        await this.props.get_objects_showcased_certificates(object)
        // await this.props.get_exchange_event_data(id, e5)
        // await this.props.get_moderator_event_data(id, e5)
        // this.props.show_loader_for_object_events(id, e5, false)
        
        this.props.emit_view_object_event(id+e5)
        this.props.fetch_and_set_loaded_object_views([id], e5)
        
        this.props.set_audio_pip_opacity_because_of_inactivity()
    }

    when_E5_item_clicked(index, id){
        this.setState({selected_e5_item: id})
        this.set_detail_data()
        this.props.load_burn_address_end_balance_events(id)
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
    }

    update_cookies(){
        var me = this;
        setTimeout(function() {
           me.set_cookies()
        }, (1 * 1000));
    }

    async when_job_post_item_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_job_post_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data();
        this.add_to_tab(id+e5, id, '?', this.props.app_state.loc['1196']/* 'jobs' */)
        this.reset_post_detail_object()
        var viewed_jobs_clone = this.state.viewed_jobs.slice()
        var pos = viewed_jobs_clone.indexOf(id)
        if(pos == -1){
            viewed_jobs_clone.push(id)
            this.setState({viewed_jobs: viewed_jobs_clone})
            this.update_cookies()
        }

        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }

        
        this.props.fetch_uploaded_files_for_object(object)
        this.props.get_tag_price_data_for_object(object)
        this.props.get_object_censored_keywords_and_accounts(object)
        
        await this.props.perform_translation_of_specific_object(object)
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
        this.props.set_audio_pip_opacity_because_of_inactivity()
    }

    async when_contract_item_clicked(index, id, e5, ignore_set_details_data, object){
        this.setState({selected_contract_item: id+e5})
        this.record_viewed_item(id+e5)
        this.props.set_extra_contract_data(object)
        if(ignore_set_details_data == null) this.set_detail_data();
        this.add_to_tab(id+e5, id, '?', this.props.app_state.loc['1197']/* 'contracts' */)
        this.reset_post_detail_object()
        var viewed_contracts_clone = this.state.viewed_contracts.slice()
        var pos = viewed_contracts_clone.indexOf(id)
        if(pos == -1){
            viewed_contracts_clone.push(id)
            this.setState({viewed_contracts: viewed_contracts_clone})
            this.update_cookies()
        }
        this.props.load_contracts_exchange_interactions_data(id, e5)
        
        // this.props.show_loader_for_object_events(id, e5, true)
        // await this.props.get_contract_event_data(id, e5)
        // await this.props.get_moderator_event_data(id, e5)
        // this.props.show_loader_for_object_events(id, e5, false)
        
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    async when_subscription_item_clicked(index, id, e5, object, ignore_set_details_data){
        this.props.set_extra_subsctiption_data(object)
        this.record_viewed_item(id+e5)
        this.setState({selected_subscription_item: id+e5})
        if(ignore_set_details_data == null) this.set_detail_data()
        this.add_to_tab(id+e5, id, '?', this.props.app_state.loc['1200']/* 'subscriptions' */)
        this.reset_post_detail_object()
        var viewed_subscriptions_clone = this.state.viewed_subscriptions.slice()
        var pos = viewed_subscriptions_clone.indexOf(id)
        if(pos == -1){
            viewed_subscriptions_clone.push(id)
            this.setState({viewed_subscriptions: viewed_subscriptions_clone})
            this.update_cookies()
        }

        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }

        // this.props.show_loader_for_object_events(id, e5, true)
        await this.props.get_objects_showcased_certificates(object)
        
        // await this.props.get_subscription_event_data(id, e5)
        // await this.props.get_moderator_event_data(id, e5)
        // this.props.show_loader_for_object_events(id, e5, false)
        
        this.props.set_audio_pip_opacity_because_of_inactivity()
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    when_post_item_clicked(index, id, e5, is_post_nsfw, object, ignore_set_details_data){
        if(is_post_nsfw){
            if(this.props.app_state.auto_skip_nsfw_warning == 'e'){
                this.open_post_nsfw_section(index, id, e5, object, 'post', ignore_set_details_data)
            }else{
                this.open_post(index, id, e5, object, ignore_set_details_data)
            }
        }else{
            this.open_post(index, id, e5, object, ignore_set_details_data)
        }
    }

    async open_post(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_post_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data()
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1213']/* 'posts' */)
        this.reset_post_detail_object()
        var viewed_posts_clone = this.state.viewed_posts.slice()
        var pos = viewed_posts_clone.indexOf(id)
        if(pos == -1){
            viewed_posts_clone.push(id)
            this.setState({viewed_posts: viewed_posts_clone})
            this.update_cookies()
        }

        this.props.fetch_uploaded_files_for_object(object)
        this.props.get_objects_messages(id, e5)
        this.props.get_post_award_data(id, e5)
        this.props.get_object_censored_keywords_and_accounts(object)
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        await this.props.perform_translation_of_specific_object(object)
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
        this.props.set_audio_pip_opacity_because_of_inactivity()
    }

    async when_channel_item_clicked(index, id, e5, object, ignore_set_details_data){
        if(!this.check_if_sender_has_paid_subscriptions2(object) && object['author'] != this.props.app_state.user_account_id[object['e5']] && ignore_set_details_data != null){
            this.show_post_item_preview_with_subscription(object, 'channel')
            return;
        }
        this.setState({selected_channel_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data()
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1214']/* 'channels' */)
        this.reset_post_detail_object()
        var viewed_channel_clone = this.state.viewed_channels.slice()
        var pos = viewed_channel_clone.indexOf(id)
        if(pos == -1){
            viewed_channel_clone.push(id)
            this.setState({viewed_channels: viewed_channel_clone})
            this.update_cookies()
        }
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }

        await this.props.fetch_uploaded_files_for_object(object)
        this.props.get_objects_messages(id, e5, object)
        // this.props.get_channel_event_data(id, e5)
        // this.props.get_moderator_event_data(id, e5)
        this.props.get_object_censored_keywords_and_accounts(object)
        await this.props.get_channel_creator_file_records(object)
        await this.props.get_channel_creator_payout_stagings(object)
        await this.props.get_channel_payout_records(object)
        if(object['ipfs'].voice_call_number_id != null){
            await this.props.get_room_participant_count(object['ipfs'].voice_call_number_id)
        }
        
        await this.props.perform_translation_of_specific_object(object)
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
        this.props.set_audio_pip_opacity_because_of_inactivity()
    }

    async when_proposal_item_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_proposal_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data();
        this.props.load_extra_proposal_data(object)
        this.add_to_tab(id+e5, id, '?', this.props.app_state.loc['1199']/* 'proposals' */)
        this.reset_post_detail_object()
        var viewed_proposals_clone = this.state.viewed_proposals.slice()
        var pos = viewed_proposals_clone.indexOf(id)
        if(pos == -1){
            viewed_proposals_clone.push(id)
            this.setState({viewed_proposals: viewed_proposals_clone})
            this.update_cookies()
        }

        this.props.fetch_uploaded_files_for_object(object)
        this.props.get_objects_messages(id, e5)
        this.props.get_proposal_event_data(id, e5)
        this.props.get_object_censored_keywords_and_accounts(object)
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
        await this.props.perform_translation_of_specific_object(object)
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    when_mail_item_clicked(index, id, object, ignore_set_details_data){
        this.setState({selected_mail_item: id})
        if(ignore_set_details_data == null) this.set_detail_data();
        this.props.fetch_uploaded_files_for_object(object)
        this.reset_post_detail_object()
        this.add_to_tab(object['e5_id'], object['id'], '?', this.props.app_state.loc['1201']/* 'mail' */)
        this.props.get_mail_messages(object)
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
    }

    async when_storefront_post_item_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_storefront_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data();
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1215']/* 'storefront' */, object['ipfs'].storefront_item_art)
        this.reset_post_detail_object()
        var viewed_storefront_clone = this.state.viewed_stores.slice()
        var pos = viewed_storefront_clone.indexOf(id)
        if(pos == -1){
            viewed_storefront_clone.push(id)
            this.setState({viewed_stores: viewed_storefront_clone})
            this.update_cookies()
        }

        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }

        await this.props.get_storefront_availability_status(object)
        await this.props.fetch_uploaded_files_for_object(object)
        await this.props.get_storefront_traffic_data(id, e5)
        await this.props.get_tag_price_data_for_object(object)
        await this.props.get_objects_showcased_certificates(object)
        await this.props.get_object_censored_keywords_and_accounts(object)
        await this.props.fetch_storefront_refund_requests(object)

        this.load_storefront_direct_purchase_certificates_if_any(object)
        
        this.props.set_audio_pip_opacity_because_of_inactivity()
        this.update_audio_video_recommended_items(this.props.app_state.loc['1215']/* 'storefront' */, object['e5_id'])
        await this.props.perform_translation_of_specific_object(object)
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    load_storefront_direct_purchase_certificates_if_any(object){
        if(object['ipfs'].verified_certificates != null && object['ipfs'].verified_certificates.length > 0){
            this.props.load_objects(31/* token_exchange */, object['ipfs'].verified_certificates, object['e5'])
        }
    }

    async when_bag_post_item_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_bag_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data();
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1216']/* 'bags' */)
        this.reset_post_detail_object()
        var viewed_bag_clone = this.state.viewed_bags.slice()
        var pos = viewed_bag_clone.indexOf(id)
        if(pos == -1){
            viewed_bag_clone.push(id)
            this.setState({viewed_bags: viewed_bag_clone})
            this.update_cookies()
        }
        
        const tags = object['ipfs']['tags'] != null ? object['ipfs']['tags'] : []
        this.props.get_tag_price_data_for_object(object, tags)
        this.props.get_object_censored_keywords_and_accounts(object)
        this.props.get_job_objects_responses(object['id'], object['e5'], 'bag')
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
        
        await this.props.load_bag_storefront_items(object)
        await this.props.get_bag_sender_transfers_events(object)
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    get_bag_stores(object){
        var items_to_deliver = object['ipfs']['bag_orders']
        if(items_to_deliver.length == 0) return []
        var stores = [];
        items_to_deliver.forEach(item => {
            stores.push(item['storefront_item_id'])
        });
        return stores
    }

    async when_contractor_post_item_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_contractor_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data();
        this.add_to_tab(id+e5, id, '?', this.props.app_state.loc['1198']/* 'contractors' */)
        this.reset_post_detail_object()
        var viewed_contractors_clone = this.state.viewed_contractors.slice()
        var pos = viewed_contractors_clone.indexOf(id)
        if(pos == -1){
            viewed_contractors_clone.push(id)
            this.setState({viewed_contractors: viewed_contractors_clone})
            this.update_cookies()
        }

        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        await this.props.fetch_uploaded_files_for_object(object)
        await this.props.get_contractor_availability_status(object)
        await this.props.get_tag_price_data_for_object(object)
        // await this.props.get_contractor_applications(id, e5)
        await this.props.get_objects_showcased_certificates(object)
        await this.props.get_object_censored_keywords_and_accounts(object)
        
        this.props.set_audio_pip_opacity_because_of_inactivity()
        await this.props.perform_translation_of_specific_object(object)
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    async when_audio_item_clicked(index, id, e5, object, ignore_set_details_data){
        if(!this.check_if_sender_has_paid_subscriptions2(object) && object['author'] != this.props.app_state.user_account_id[object['e5']] && ignore_set_details_data != null){
            this.show_post_item_preview_with_subscription(object, 'audio')
            return;
        }
        this.setState({selected_audio_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data()
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1264k']/* 'audioport' */, object['ipfs'].album_art)
        this.reset_post_detail_object()
        var viewed_audios_clone = this.state.viewed_audios.slice()
        var pos = viewed_audios_clone.indexOf(id)
        if(pos == -1){
            viewed_audios_clone.push(id)
            this.setState({viewed_audios: viewed_audios_clone})
            this.update_cookies()
        }

        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }

        await this.props.start_object_file_viewcount_fetch(object, 'audio')
        await this.props.fetch_uploaded_files_for_object(object, true)
        this.props.get_object_censored_keywords_and_accounts(object)
        await this.props.perform_translation_of_specific_object(object)
        this.props.set_audio_pip_opacity_because_of_inactivity()

        await this.props.fetch_objects_to_load_from_searched_tags(object['ipfs'].entered_indexing_tags, this.get_selected_page(), '', [object['e5']+':'+object['author']])

        await this.update_audio_video_recommended_items(this.props.app_state.loc['1264k']/* 'audioport' */, object['e5_id'])
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    when_playlist_selected(song, index){
        this.setState({selected_audio_item: song['song_id']})
        this.set_detail_data()
        this.reset_post_detail_object()
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
    }

    play_album_from_list_section = async(object) =>{
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            // this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
        }else{
            var items = this.get_songs_to_display(object)
            var item = items[0]
            if(!this.has_file_loaded(item['track'])){
                this.render_top_notification(this.props.app_state.loc['1264as']/* 'Loading...' */, 1000)
                await this.props.fetch_uploaded_files_for_object(object)
            }
            this.props.play_song(item, object, this.get_audio_items(''), this.is_page_my_collection_page(), false)
        }
    }

    play_song_from_list_section = async (item, object, audio_items, is_page_my_collection_page, should_shuffle) => {
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
        }
        else{
            if(!this.has_file_loaded(item['track'])){
                this.render_top_notification(this.props.app_state.loc['1264as']/* 'Loading...' */, 1000)
                await this.props.fetch_uploaded_files_for_object(object)
            }
            this.props.play_song(item, object, audio_items, is_page_my_collection_page, should_shuffle)
        }
        
    }

    has_file_loaded(file){
        var ecid_obj = this.get_cid_split(file)
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] == null) return false;
        var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
        if(data == null || data['data'] == null) return false
        return true
    }

    get_cid_split(ecid){
        var split_cid_array = ecid.split('_');
        var filetype = split_cid_array[0]
        var cid_with_storage = split_cid_array[1]
        var cid = cid_with_storage
        var storage = 'ch'
        if(cid_with_storage.includes('.')){
            var split_cid_array2 = cid_with_storage.split('.')
            cid = split_cid_array2[0]
            storage = split_cid_array2[1]
        }

        return{'filetype':filetype, 'cid':cid, 'storage':storage, 'full':ecid}
    }

    get_songs_to_display(object){
        if(this.is_page_my_collection_page()){
            var songs_to_display = []
            var items = object['ipfs'].songs
            items.forEach(song => {
                if(this.is_song_available_for_adding_to_playlist(song)){
                    songs_to_display.push(song)
                }
            });
            return songs_to_display
        }else{
            return object['ipfs'].songs
        }
    }

    is_song_available_for_adding_to_playlist(song){
        var my_songs = this.props.app_state.my_tracks
        if(my_songs.includes(song['song_id'])){
            return true
        }
        return false
    }

    is_page_my_collection_page(){
        var page_id = this.get_page_id()
        var my_collection_page_id = this.props.app_state.loc['1264k']/* 'audioport' */ + this.props.app_state.loc['1264l']/* 'acquired' */
        if(page_id == my_collection_page_id){
            return true
        }
        return false
    }


    when_video_item_clicked(index, id, e5, is_post_nsfw, object, ignore_set_details_data){
        if(is_post_nsfw){
            if(this.props.app_state.auto_skip_nsfw_warning == 'e'){
                this.open_post_nsfw_section(index, id, e5, object, 'video', ignore_set_details_data)
            }else{
                this.open_video(index, id, e5, object, ignore_set_details_data)
            }
        }else{
            this.open_video(index, id, e5, object, ignore_set_details_data)
        }
    }

    async open_video(index, id, e5, object, ignore_set_details_data){
        if(!this.check_if_sender_has_paid_subscriptions2(object) && object['author'] != this.props.app_state.user_account_id[object['e5']] && ignore_set_details_data != null){
            this.show_post_item_preview_with_subscription(object, 'video')
            return;
        }
        this.setState({selected_video_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data()
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1264p']/* 'videoport' */, object['ipfs'].album_art)
        this.reset_post_detail_object()
        var viewed_videos_clone = this.state.viewed_videos.slice()
        var pos = viewed_videos_clone.indexOf(id)
        if(pos == -1){
            viewed_videos_clone.push(id)
            this.setState({viewed_videos: viewed_videos_clone})
            this.update_cookies()
        }

        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }

        await this.props.start_object_file_viewcount_fetch(object, 'video')
        await this.props.fetch_uploaded_files_for_object(object, true)
        // this.props.get_objects_messages(id, e5)
        // this.props.get_post_award_data(id, e5)
        this.props.get_object_censored_keywords_and_accounts(object)
        await this.props.perform_translation_of_specific_object(object)
        this.props.set_audio_pip_opacity_because_of_inactivity()

        await this.props.fetch_objects_to_load_from_searched_tags(object['ipfs'].entered_indexing_tags, this.get_selected_page(), '', [object['e5']+':'+object['author']])

        await this.update_audio_video_recommended_items(this.props.app_state.loc['1264p']/* 'videoport' */, object['e5_id'])
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    play_videopost_from_list_section = async (object) => {
        var items = this.get_videos_to_display(object)
        var item = items[0]
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            // this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
        }else if(!this.is_video_available_for_viewing(item)){
            // this.render_top_notification(this.props.app_state.loc['b2527f']/* 'You need to purchase access to the video first.' */, 5000)
        }
        else{
            this.props.play_video(item, object)
        }
    }

    play_video_from_list_section = async (item, object) => {
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
        }
        else if(!this.is_video_available_for_viewing(item)){
            this.props.open_purchase_video_ui(object)
            this.render_top_notification(this.props.app_state.loc['b2527f']/* 'You need to purchase access to the video first.' */, 5000)
        }
        else{
            if(!this.has_file_loaded(item['video'])){
                this.render_top_notification(this.props.app_state.loc['1264as']/* 'Loading...' */, 1000)
                await this.props.fetch_uploaded_files_for_object(object)
            }
            this.props.play_video(item, object)
        }
    }

    get_videos_to_display(object){
        if(this.is_page_my_videopost_collection_page()){
            var videos_to_display = []
            var items = object['ipfs'].videos
            items.forEach(video => {
                videos_to_display.push(video)
            });
            return videos_to_display
        }else{
            return object['ipfs'].videos
        }
    }

    is_page_my_videopost_collection_page(){
        var page_id = this.get_page_id()
        var my_collection_page_id = this.props.app_state.loc['1264p']/* 'videoport' */ + this.props.app_state.loc['1264l']/* 'acquired' */
        if(page_id == my_collection_page_id){
            return true
        }
        return false
    }

    is_video_available_for_viewing(video){
        if(video['price_data'].length == 0) return true;
        var my_video = this.props.app_state.my_videos
        if(my_video.includes(video['video_id'])){
            return true
        }
        return false
    }

    async when_nitro_item_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_nitro_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data()
        this.add_to_tab(id+e5, id, '?', this.props.app_state.loc['1264s']/* 'nitro' */, object['ipfs'].album_art)
        this.reset_post_detail_object()
        var viewed_nitros_clone = this.state.viewed_nitros.slice()
        var pos = viewed_nitros_clone.indexOf(id)
        if(pos == -1){
            viewed_nitros_clone.push(id)
            this.setState({viewed_nitros: viewed_nitros_clone})
            this.update_cookies()
        }

        this.props.fetch_uploaded_files_for_object(object)
        this.props.get_objects_messages(id, e5)
        this.props.load_nitro_node_details(object, true)
        this.props.load_my_account_storage_info(object)
        this.props.get_object_censored_keywords_and_accounts(object)
        this.props.get_nitro_purchases(object)
        this.props.get_nitro_telemetry_data(object)
        this.props.get_indexer_storage_acquisition_metrics(object)
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
        await this.props.perform_translation_of_specific_object(object)
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    when_bill_item_clicked(object, ignore_set_details_data){
        this.setState({selected_bill_item: object['e5_id']})
        if(ignore_set_details_data == null) this.set_detail_data();
        this.reset_post_detail_object()
        this.add_to_tab(object['e5_id'], object['id'], 'w', this.props.app_state.loc['1264ai']/* bills */)
        this.props.perform_bill_object_payment_search(object)
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
    }

    async when_poll_item_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_poll_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data()
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1264ao']/* 'polls' */)
        this.reset_post_detail_object()
        var viewed_polls_clone = this.state.viewed_polls.slice()
        var pos = viewed_polls_clone.indexOf(id)
        if(pos == -1){
            viewed_polls_clone.push(id)
            this.setState({viewed_polls: viewed_polls_clone})
            this.update_cookies()
        }
        this.props.fetch_uploaded_files_for_object(object)
        this.props.get_objects_votes(id, e5, object)
        this.props.get_poll_results(id, e5, object)
        this.props.get_my_voter_weight(object)
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
        await this.props.perform_translation_of_specific_object(object)
        await this.props.emit_view_object_event(id+e5)
        await this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    async when_certificate_object_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_certificate_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data();
        var viewed_certificates_clone = this.state.viewed_certificates.slice()
        var pos = viewed_certificates_clone.indexOf(id)
        if(pos == -1){
            viewed_certificates_clone.push(id)
            this.setState({viewed_certificates: viewed_certificates_clone})
            this.update_cookies()
        }
        this.props.load_extra_token_data(object)
        this.add_to_tab(id+e5, id, 'w', this.props.app_state.loc['1264bw']/* 'certificates' */)
        this.reset_post_detail_object()
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
        
        // this.props.show_loader_for_object_events(id, e5, true)
        await this.props.fetch_uploaded_files_for_object(object)
        // await this.props.get_certificate_bond_coupon_stagings(object)
        // await this.props.load_exchanges_royalty_payout_event_data(object['id'], object['e5'])
        await this.props.load_target_or_object_accounts_obligation_data([object['id']], object['e5'])
        this.props.get_verified_certificate_data(object)
        
        // await this.props.get_exchange_event_data(id, e5)
        // await this.props.get_moderator_event_data(id, e5)
        // this.props.show_loader_for_object_events(id, e5, false)
        
        await this.props.perform_translation_of_specific_object(object)
        this.props.emit_view_object_event(id+e5)
        this.props.fetch_and_set_loaded_object_views([id], e5)
    }

    async when_crossexchange_object_clicked(index, id, e5, object, ignore_set_details_data){
        this.setState({selected_crossexchange_item: id+e5})
        this.record_viewed_item(id+e5)
        if(ignore_set_details_data == null) this.set_detail_data();
        var viewed_crossexchanges_clone = this.state.viewed_crossexchanges.slice()
        var pos = viewed_crossexchanges_clone.indexOf(id)
        if(pos == -1){
            viewed_crossexchanges_clone.push(id)
            this.setState({viewed_crossexchanges: viewed_crossexchanges_clone})
            this.update_cookies()
        }
        this.props.load_extra_token_data(object)
        this.add_to_tab(id+e5, id, 'w', this.props.app_state.loc['1264bx']/* 'cross-exchanges' */)
        this.reset_post_detail_object()
        if(this.props.screensize == 's' && this.state.view_post_bottomsheet == false){
            this.open_view_object_bottomsheet()
        }
        this.props.set_audio_pip_opacity_because_of_inactivity()
        // this.props.show_loader_for_object_events(id, e5, true)
        await this.props.fetch_uploaded_files_for_object(object)
        await this.props.get_objects_showcased_certificates(object)
        await this.props.perform_translation_of_specific_object(object)

        // await this.props.get_moderator_event_data(id, e5)
        // this.props.show_loader_for_object_events(id, e5, false)

        this.props.emit_view_object_event(id+e5)
        this.props.fetch_and_set_loaded_object_views([id], e5)
    }




    select_deselect_tag(tag, pos){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.props.notify(this.props.app_state.loc['1234']/* 'First set your wallet to follow that tag.' */, 4500)
            return;
        }
        var page = this.state.page
        if(page == '?'){
            this.props.when_select_deselect_work_tag(tag, pos)
        }
        else if(page == 'e'){
            this.props.when_select_deselect_explore_tag(tag, pos)
        }
        else if(page == 'w'){
            this.props.when_select_deselect_explore_tag(tag, pos)
        }
    }

    set_detail_data(){
        var selected_page = this.state.page
        var selected_tag = ''
        if(selected_page == '?'){
            selected_tag = this.state.work_page_tags_object['i'].active
            
            const selected_item = this.state.work_page_tags_object[this.state.work_page_tags_object['i'].active][2][0]
            if(this.state.work_page_tags_object[this.state.work_page_tags_object['i'].active][1][selected_item] == this.props.app_state.loc['1264bo']/* 'direct-message 💬' */){
                selected_tag = this.props.app_state.loc['1264bo']/* 'direct-message 💬' */
            }
        }
        else if(selected_page == 'e'){
            selected_tag = this.state.explore_page_tags_object['i'].active
        }
        else if(selected_page == 'w'){
            var selected_item = this.state.wallet_page_tags_object['e'][2][0];
            selected_tag = this.state.wallet_page_tags_object['e'][1][selected_item];

            if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1264ai']/* bills */){
                selected_tag = this.state.wallet_page_tags_object['i'].active
            }
            else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1218']/* 'ends' */){
                selected_tag = this.state.wallet_page_tags_object['i'].active
            }
            else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1219']/* 'spends' */){
                selected_tag = this.state.wallet_page_tags_object['i'].active
            }
            else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1264bw']/* 'certificates' */){
                selected_tag = this.state.wallet_page_tags_object['i'].active
            }
            else if(this.state.wallet_page_tags_object['i'].active == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
                selected_tag = this.state.wallet_page_tags_object['i'].active
            }
            
        }
        this.setState({detail_page: selected_page, detail_selected_tag: selected_tag})
    }

    add_to_tab(object_e5_id, object_id, selected_page, selected_tag, image){
        var clone = this.state.tabs.slice()
        if(this.props.app_state.visible_tabs == 'e') return;

        if(this.does_tabs_contain_id(object_e5_id) == true){
            for(var i=0; i<clone.length; i++){
                if(clone[i]['e5_id'] == object_e5_id){
                    const index = i;
                    clone.splice(index, 1); // 2nd parameter means remove one item only
                }
            }
        }
        var obj = {
            'selected_tag':selected_tag, 
            'selected_page':selected_page, 
            'e5_id':object_e5_id, 
            'id':object_id,
            'image':image
        }
        clone.push(obj)


        var me = this;
        setTimeout(function() {
            me.setState({tabs: clone})
            me.update_cookies()
        }, (1 * 100));
    }

    does_tabs_contain_id(e5_id){
        var contains = false
        this.state.tabs.forEach(element => {
            if(element['e5_id'] == e5_id){
                contains = true
            }
        });
        return contains
    }

    show_post_item_preview_with_subscription(post, type){
        const item = post;
        var required_subscriptions = item['ipfs'].selected_subscriptions || []
        var creator_group_subscriptions = item['ipfs'].creator_group_subscriptions || []
        const ids = {}

        creator_group_subscriptions.forEach(subscription_e5_id => {
            var subscription_id = subscription_e5_id.split('E')[0]
            var subscription_e5 = 'E'+subscription_e5_id.split('E')[1]
            if(ids[subscription_e5] == null){
                ids[subscription_e5] = []
            }
            ids[subscription_e5].push(parseInt(subscription_id))
        });
        required_subscriptions.forEach(subscription_e5_id => {
            var subscription_id = subscription_e5_id
            var subscription_e5 = 'E25'
            if(subscription_e5_id.includes('E')){
                subscription_id = subscription_e5_id.split('E')[0]
                subscription_e5 = 'E'+subscription_e5_id.split('E')[1]
            }
            if(ids[subscription_e5] == null){
                ids[subscription_e5] = []
            }
            ids[subscription_e5].push(parseInt(subscription_id))
        });
        console.log('show_post_item_preview_with_subscription', ids)
        Object.keys(ids).forEach(e5_item => {
            this.props.load_objects(33/* subscription */, ids[e5_item], e5_item)
        });
        this.open_post_preview_section(post, type)
    }

    open_object_in_homepage(target, e5, type){
        this.open_notification_link(target, e5, type)
    }

    check_if_sender_has_paid_subscriptions2(object){
        var required_subscriptions = object['ipfs'].selected_subscriptions
        var creator_group_subscriptions = object['ipfs'].creator_group_subscriptions
        
        if(creator_group_subscriptions != null && creator_group_subscriptions.length > 0){
            var has_sender_paid_all_subs = false
            creator_group_subscriptions.forEach(subscription_e5_id => {
                var subscription_id = subscription_e5_id.split('E')[0]
                var subscription_e5 = 'E'+subscription_e5_id.split('E')[1]
                if(this.has_paid_subscription(parseInt(subscription_id), subscription_e5)){
                    //if at least one subscription has been paid
                    has_sender_paid_all_subs=  true
                }
            });
            return has_sender_paid_all_subs
        }
        else if(required_subscriptions != null && required_subscriptions.length > 0){
            var has_sender_paid_all_subs2 = false
            required_subscriptions.forEach(subscription_e5_id => {
                var subscription_id = subscription_e5_id
                var subscription_e5 = 'E25'
                if(subscription_e5_id.includes('E')){
                    subscription_id = subscription_e5_id.split('E')[0]
                    subscription_e5 = 'E'+subscription_e5_id.split('E')[1]
                }
                if(this.has_paid_subscription(parseInt(subscription_id), subscription_e5)){
                    has_sender_paid_all_subs2 =  true
                }
            });
            return has_sender_paid_all_subs2
        }else{
            return true
        }
    }

    has_paid_subscription(subscription_id, e5){
        var my_payment = this.props.app_state.my_subscription_payment_mappings[e5][subscription_id]
        if(my_payment == null || my_payment == 0) return false;
        return true
    }



















    render_post_detail_object(size, height, width){
        var h = height - 48
        if(this.props.app_state.visible_tabs == 'e') h = height
        return(
            <div>
                {this.render_page_tabs()}
                <PostDetailSection ref={this.detail_section} page={this.state.page} work_page_tags_object={this.state.work_page_tags_object} wallet_page_tags_object={this.state.wallet_page_tags_object} explore_page_tags_object={this.state.explore_page_tags_object} detail_page={this.state.detail_page} detail_selected_tag={this.state.detail_selected_tag}

                selected_ether_item={this.state.selected_ether_item} selected_end_item={this.state.selected_end_item} selected_spend_item={this.state.selected_spend_item} selected_e5_item={this.state.selected_e5_item} selected_job_post_item={this.state.selected_job_post_item} selected_contract_item={this.state.selected_contract_item} selected_subscription_item={this.state.selected_subscription_item} selected_post_item={this.state.selected_post_item} selected_channel_item={this.state.selected_channel_item} selected_proposal_item={this.state.selected_proposal_item} selected_mail_item={this.state.selected_mail_item} selected_storefront_item={this.state.selected_storefront_item} selected_bag_item={this.state.selected_bag_item} selected_contractor_item={this.state.selected_contractor_item} selected_coin_item={this.state.selected_coin_item} selected_audio_item={this.state.selected_audio_item} selected_video_item={this.state.selected_video_item} selected_nitro_item={this.state.selected_nitro_item} selected_bill_item={this.state.selected_bill_item} selected_poll_item={this.state.selected_poll_item} selected_direct_message_item={this.state.selected_direct_message_item} selected_certificate_item={this.state.selected_certificate_item} selected_crossexchange_item={this.state.selected_crossexchange_item}

                height={h} screensize={this.props.screensize} width={width} app_state={this.props.app_state} open_send_receive_ether_bottomsheet={this.props.open_send_receive_ether_bottomsheet.bind(this)} theme={this.props.theme} open_wiki_bottomsheet={this.props.open_wiki_bottomsheet.bind(this)} notify={this.render_top_notification.bind(this)}
                
                when_view_image_clicked={this.when_view_image_clicked.bind(this)} when_edit_job_tapped={this.when_edit_job_tapped.bind(this)} fetch_objects_data={this.props.fetch_objects_data.bind(this)}
                
                viewed_posts={this.state.viewed_posts} viewed_channels={this.state.viewed_channels} viewed_jobs={this.state.viewed_jobs} viewed_contracts={this.state.viewed_contracts} viewed_subscriptions={this.state.viewed_subscriptions} viewed_proposals={this.state.viewed_proposals} viewed_stores={this.state.viewed_stores} viewed_bags={this.state.viewed_bags} viewed_contractors={this.state.viewed_contractors} viewed_audios={this.state.viewed_audios} viewed_videos={this.state.viewed_videos} viewed_nitros={this.state.viewed_nitros} viewed_polls={this.state.viewed_polls} viewed_certificates={this.state.viewed_certificates} viewed_crossexchanges={this.state.viewed_crossexchanges}

                open_mint_burn_token_ui={this.open_mint_burn_token_ui.bind(this)} open_transfer_ui={this.open_transfer_ui.bind(this)} open_enter_contract_ui={this.open_enter_contract_ui.bind(this)} open_extend_contract_ui={this.open_extend_contract_ui.bind(this)} open_exit_contract_ui={this.open_exit_contract_ui.bind(this)} open_new_proposal_ui={this.open_new_proposal_ui.bind(this)}
                open_vote_proposal_ui={this.open_vote_proposal_ui.bind(this)} open_sumbit_proposal_ui={this.open_sumbit_proposal_ui.bind(this)} open_pay_subscription_ui={this.open_pay_subscription_ui.bind(this)} open_cancel_subscription_ui={this.open_cancel_subscription_ui.bind(this)} open_collect_subscription_ui={this.open_collect_subscription_ui.bind(this)} open_modify_subscription_ui={this.open_modify_subscription_ui.bind(this)} open_modify_contract_ui={this.open_modify_contract_ui.bind(this)} open_modify_token_ui={this.open_modify_token_ui.bind(this)} open_exchange_transfers_ui={this.open_exchange_transfers_ui.bind(this)} open_force_exit_ui={this.open_force_exit_ui.bind(this)} open_archive_proposal_ui={this.open_archive_proposal_ui.bind(this)} open_freeze_unfreeze_ui={this.open_freeze_unfreeze_ui.bind(this)} open_authmint_ui={this.open_authmint_ui.bind(this)} open_moderator_ui={this.open_moderator_ui.bind(this)} show_images={this.props.show_images.bind(this)}

                add_mail_to_stack_object={this.props.add_mail_to_stack_object.bind(this)} add_channel_message_to_stack_object={this.props.add_channel_message_to_stack_object.bind(this)} add_post_reply_to_stack={this.props.add_post_reply_to_stack.bind(this)} open_respond_to_job_ui={this.open_respond_to_job_ui.bind(this)} view_application_contract={this.view_application_contract.bind(this)} add_job_message_to_stack_object={this.props.add_job_message_to_stack_object.bind(this)} add_proposal_message_to_stack_object={this.props.add_proposal_message_to_stack_object.bind(this)} add_audio_reply_to_stack={this.props.add_audio_reply_to_stack.bind(this)} add_video_reply_to_stack={this.props.add_video_reply_to_stack.bind(this)} add_nitro_reply_to_stack={this.props.add_nitro_reply_to_stack.bind(this)}
                delete_message_from_stack={this.props.delete_message_from_stack.bind(this)}
                
                open_add_to_bag={this.props.open_add_to_bag.bind(this)} open_fulfil_bag_request={this.props.open_fulfil_bag_request.bind(this)} view_bag_application_contract={this.view_bag_application_contract.bind(this)} open_direct_purchase={this.open_direct_purchase.bind(this)} open_send_job_request_ui={this.props.open_send_job_request_ui.bind(this)} show_withdraw_ether_bottomsheet={this.props.show_withdraw_ether_bottomsheet.bind(this)}

                open_clear_purchase={this.props.open_clear_purchase.bind(this)} add_bag_message_to_stack_object={this.props.add_bag_message_to_stack_object.bind(this)} add_storefront_message_to_stack_object={this.props.add_storefront_message_to_stack_object.bind(this)} open_view_job_request_ui={this.props.open_view_job_request_ui} open_view_contract_ui={this.props.open_view_contract_ui.bind(this)}

                get_contract_items={this.get_contract_items.bind(this)} get_bag_items={this.get_bag_items.bind(this)} get_channel_items={this.get_channel_items.bind(this)} get_contractor_items={this.get_contractor_items.bind(this)} get_exchange_tokens={this.get_exchange_tokens.bind(this)} get_job_items={this.get_job_items.bind(this)} get_mail_items={this.get_mail_items.bind(this)} get_post_items={this.get_post_items.bind(this)}
                get_proposal_items={this.get_proposal_items.bind(this)} get_storefront_items={this.get_storefront_items.bind(this)} get_subscription_items={this.get_subscription_items.bind(this)} get_audio_items={this.get_audio_items.bind(this)} get_video_items={this.get_video_items.bind(this)} get_nitro_items={this.get_nitro_items.bind(this)} get_bill_items={this.get_bill_items.bind(this)} get_poll_items={this.get_poll_items.bind(this)} get_certificate_items={this.get_certificate_items.bind(this)} get_crossexchange_items={this.get_crossexchange_items.bind(this)}

                add_id_to_contacts={this.add_id_to_contacts.bind(this)} open_edit_object={this.props.open_edit_object.bind(this)} open_award_ui={this.open_give_awards.bind(this)}

                get_job_objects_responses={this.props.get_job_objects_responses.bind(this)} get_objects_messages={this.props.get_objects_messages.bind(this)} get_contractor_applications={this.props.get_contractor_applications.bind(this)} get_post_award_data={this.props.get_post_award_data.bind(this)} get_e5_data={this.get_e5_data.bind(this)} show_add_comment_bottomsheet={this.props.show_add_comment_bottomsheet.bind(this)}

                get_contract_event_data={this.props.get_contract_event_data.bind(this)} get_proposal_event_data={this.props.get_proposal_event_data.bind(this)} get_subscription_event_data={this.props.get_subscription_event_data.bind(this)} get_exchange_event_data={this.props.get_exchange_event_data.bind(this)} get_moderator_event_data={this.props.get_moderator_event_data.bind(this)} get_accounts_payment_information={this.props.get_accounts_payment_information.bind(this)} show_depthmint_bottomsheet={this.props.show_depthmint_bottomsheet.bind(this)} open_wallet_guide_bottomsheet={this.props.open_wallet_guide_bottomsheet.bind(this)}
                
                pin_bag={this.pin_bag.bind(this)} pin_channel={this.pin_channel.bind(this)} pin_item={this.pin_item.bind(this)} pin_post={this.pin_post.bind(this)} pin_subscription={this.pin_subscription.bind(this)} pin_proposal={this.pin_proposal.bind(this)} pin_contractor={this.pin_contractor.bind(this)} pin_contract={this.pin_contract.bind(this)} pin_job={this.pin_job.bind(this)} pin_audio={this.pin_audio.bind(this)} pin_video={this.pin_video.bind(this)} pin_nitro={this.pin_nitro.bind(this)} pin_bill={this.pin_bill.bind(this)} pin_poll={this.pin_poll.bind(this)} pin_token={this.pin_token.bind(this)} pin_certificate={this.pin_certificate.bind(this)} pin_crossexchange={this.pin_crossexchange.bind(this)}
                
                get_channel_event_data={this.props.get_channel_event_data.bind(this)} open_e5_link={this.open_e5_link.bind(this)} open_rpc_settings={this.open_rpc_settings.bind(this)} get_wallet_data_for_specific_e5={this.props.get_wallet_data_for_specific_e5.bind(this)}
                view_number={this.props.view_number.bind(this)}

                open_royalty_staging_ui={this.open_royalty_staging.bind(this)}
                view_royalty_staging={this.open_view_posted_royalty_staging.bind(this)}

                load_exchanges_royalty_event_data={this.props.load_exchanges_royalty_event_data.bind(this)}
                load_exchanges_royalty_payout_event_data={this.props.load_exchanges_royalty_payout_event_data.bind(this)} start_send_receive_coin_bottomsheet={this.props.start_send_receive_coin_bottomsheet.bind(this)} update_coin_balances={this.props.update_coin_balances.bind(this)}

                open_purchase_album_ui={this.props.show_buy_album_bottomsheet.bind(this)} play_song={this.props.play_song.bind(this)} get_page_id={this.get_page_id.bind(this)} show_dialog_bottomsheet={this.props.show_dialog_bottomsheet.bind(this)} play_song_in_playlist={this.props.play_song_in_playlist.bind(this)}
                update_order_of_songs_in_playlist={this.props.update_order_of_songs_in_playlist.bind(this)} download_playlist={this.props.download_playlist.bind(this)}

                when_pdf_file_opened={this.props.when_pdf_file_opened.bind(this)} open_purchase_video_ui={this.props.open_purchase_video_ui.bind(this)} play_video={this.props.play_video.bind(this)} show_buy_nitro_storage_bottomsheet={this.props.show_buy_nitro_storage_bottomsheet.bind(this)} show_configure_nitro_node_bottomsheet={this.props.show_configure_nitro_node_bottomsheet.bind(this)} load_nitro_node_details={this.props.load_nitro_node_details.bind(this)} load_my_account_storage_info={this.props.load_my_account_storage_info.bind(this)} block_post={this.props.block_post.bind(this)}

                when_discography_audio_item_clicked={this.when_discography_audio_item_clicked.bind(this)} when_discography_video_item_clicked={this.when_discography_video_item_clicked.bind(this)}

                when_zip_file_opened={this.props.when_zip_file_opened.bind(this)} follow_unfollow_post_author={this.props.follow_unfollow_post_author.bind(this)}
                connect_to_node={this.props.connect_to_node.bind(this)} get_mail_messages={this.props.get_mail_messages.bind(this)} when_e5_link_tapped={this.props.when_e5_link_tapped.bind(this)} repost_audiopost={this.props.repost_audiopost.bind(this)} repost_videopost={this.props.repost_videopost.bind(this)} repost_post={this.props.repost_post.bind(this)}

                perform_bill_object_payment_search={this.props.perform_bill_object_payment_search.bind(this)} open_vote_in_poll_ui={this.props.show_view_vote_poll_bottomsheet.bind(this)} show_view_calculate_poll_result_bottomsheet={this.props.show_view_calculate_poll_result_bottomsheet.bind(this)} select_deselect_tag={this.select_deselect_tag.bind(this)} when_catalogue_storefront_item_clicked={this.when_catalogue_storefront_item_clicked.bind(this)} open_stage_creator_ui={this.props.open_stage_creator_ui.bind(this)} hash_data_with_specific_e5={this.props.hash_data_with_specific_e5.bind(this)}

                open_participate_in_auction={this.props.show_view_bid_in_auction_bottomsheet.bind(this)} get_direct_purchase_events={this.props.get_direct_purchase_events.bind(this)}
                get_storefront_auction_bids={this.props.get_storefront_auction_bids.bind(this)}

                get_current_channel_creator_payout_info_if_possible={this.props.get_current_channel_creator_payout_info_if_possible.bind(this)} play_individual_track={this.props.play_individual_track.bind(this)} play_individual_video={this.props.play_individual_video.bind(this)} get_nitro_purchases={this.props.get_nitro_purchases.bind(this)} when_file_link_tapped={this.props.when_file_link_tapped.bind(this)} get_nitro_log_stream_data={this.props.get_nitro_log_stream_data.bind(this)}

                show_view_iframe_link_bottomsheet={this.props.show_view_iframe_link_bottomsheet.bind(this)} show_view_map_location_pins={this.props.show_view_map_location_pins.bind(this)} similar_posts={this.state.similar_posts} get_account_id_from_alias={this.props.get_account_id_from_alias.bind(this)} emit_new_chat_typing_notification={this.props.emit_new_chat_typing_notification.bind(this)} get_direct_purchase_orders={this.props.get_direct_purchase_orders.bind(this)} get_direct_purchase_files={this.props.get_direct_purchase_files.bind(this)}

                emit_contractor_availability_notification={this.props.emit_contractor_availability_notification.bind(this)} get_storefront_order_status={this.props.get_storefront_order_status.bind(this)} show_view_purchase_credits={this.props.show_view_purchase_credits.bind(this)} get_recipient_address={this.props.get_recipient_address.bind(this)} calculate_credit_balance={this.props.calculate_credit_balance.bind(this)} get_objects_from_socket_and_set_in_state={this.props.get_objects_from_socket_and_set_in_state.bind(this)}

                start_object_file_viewcount_fetch={this.props.start_object_file_viewcount_fetch.bind(this)} export_order={this.props.export_order.bind(this)} load_prepurchase_balance_for_prompt={this.props.load_prepurchase_balance_for_prompt.bind(this)} show_successful_send_bottomsheet={this.props.show_successful_send_bottomsheet.bind(this)} send_direct_message={this.props.send_direct_message.bind(this)} when_file_tapped={this.props.when_file_tapped.bind(this)}

                show_view_configure_obligations={this.props.show_view_configure_obligations.bind(this)} emit_subscribe_to_obligation_event={this.props.emit_subscribe_to_obligation_event.bind(this)}
                does_entered_text_contain_reserved_keywords={this.props.does_entered_text_contain_reserved_keywords.bind(this)}
                show_exchange_deposit_bottomsheet={this.props.show_exchange_deposit_bottomsheet.bind(this)} show_bridge_ether_bottomsheet={this.props.show_bridge_ether_bottomsheet.bind(this)} show_account_details={this.show_account_details.bind(this)} open_send_purchase_request_ui={this.props.open_send_purchase_request_ui.bind(this)} get_storefron_purchase_requests={this.props.get_storefron_purchase_requests.bind(this)}

                open_view_storefront_request_ui={this.props.open_view_storefront_request_ui.bind(this)} get_storefront_bag_payment_update_messages={this.props.get_storefront_bag_payment_update_messages.bind(this)} get_bag_sender_transfers_events={this.props.get_bag_sender_transfers_events.bind(this)} reload_all_messages={this.props.reload_all_messages.bind(this)} when_selected_e5_changed={this.props.when_selected_e5_changed.bind(this)}

                show_add_stake_bottomsheet={this.props.show_add_stake_bottomsheet.bind(this)} show_coupon_payment_bottomsheet={this.props.show_coupon_payment_bottomsheet.bind(this)} get_certificate_bond_coupon_stagings={this.props.get_certificate_bond_coupon_stagings.bind(this)} show_staged_coupon_bottomsheet={this.props.show_staged_coupon_bottomsheet.bind(this)}

                load_accounts_non_fungible_token_data={this.props.load_accounts_non_fungible_token_data.bind(this)} perform_fractionalized_certificate_search={this.perform_fractionalized_certificate_search.bind(this)} get_verified_certificate_data={this.props.get_verified_certificate_data.bind(this)}

                get_searched_tag_price_data_for_search={this.props.get_searched_tag_price_data_for_search.bind(this)} show_crossexchange_swap_bottomsheet={this.props.show_crossexchange_swap_bottomsheet.bind(this)} show_bridge_coin_bottomsheet={this.props.show_bridge_coin_bottomsheet.bind(this)} refresh_wallet={this.props.refresh_wallet.bind(this)} show_post_item_preview_with_subscription={this.show_post_item_preview_with_subscription.bind(this)}

                get_channel_creator_payout_stagings={this.props.get_channel_creator_payout_stagings.bind(this)} get_channel_payout_records={this.props.get_channel_payout_records.bind(this)}
                show_swap_ether_bottomsheet={this.props.show_swap_ether_bottomsheet.bind(this)} get_token_chart_data={this.props.get_token_chart_data.bind(this)} load_objects={this.props.load_objects.bind(this)} get_object_by_id_and_type={this.props.get_object_by_id_and_type.bind(this)} load_object_certificate_showcasing_events={this.props.load_object_certificate_showcasing_events.bind(this)}

                load_token_certificate_chain={this.props.load_token_certificate_chain.bind(this)} load_nft_certificate_parent_objects={this.props.load_nft_certificate_parent_objects.bind(this)} get_objects_showcased_certificates={this.props.get_objects_showcased_certificates.bind(this)} fetch_uploaded_files_for_object={this.props.fetch_uploaded_files_for_object.bind(this)}

                get_ether_blockexplorer_link={this.props.get_ether_blockexplorer_link.bind(this)}
                auto_stack_subscription={this.auto_stack_subscription.bind(this)} perform_translation_of_specific_object={this.props.perform_translation_of_specific_object.bind(this)} broadcast_my_location_under_specific_pretense={this.props.broadcast_my_location_under_specific_pretense.bind(this)}

                load_contract_obligation_fulfilment_info={this.props.load_contract_obligation_fulfilment_info.bind(this)} enter_chatroom_if_socket_enabled={this.props.enter_chatroom_if_socket_enabled.bind(this)} fetch_storefront_refund_requests={this.props.fetch_storefront_refund_requests.bind(this)} show_view_configure_spend_structures={this.props.show_view_configure_spend_structures.bind(this)}

                show_view_bulk_update_order_statuses={this.props.show_view_bulk_update_order_statuses.bind(this)}
                is_item_pinned={this.is_item_pinned.bind(this)}
                />
            </div>
        )
    }

    reset_post_detail_object(){
        var me = this;
        setTimeout(function() {
            me.detail_section.current?.reset_detail_section_tags()
        }, (1 * 300));
    }

    reset_chat_scroll_position(){
        var me = this;
        setTimeout(function() {
            me.detail_section.current?.reset_chat_scroll_position()
        }, (1 * 300));
    }

    continue_with_sending_message(object){
        this.detail_section.current?.continue_with_sending_message(object)
    }


    render_top_notification(data, duration){
        const time = duration == null ? 1000: duration;
        return this.props.notify(data, time)
        const id = "id3"
        toast(this.render_toast_item(data), {
            position: "top-center",
            autoClose: time,
            closeButton: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            transition: Slide,
            containerId:id,
            toastId:data,
            hideProgressBar: true,
            style:{'background-color':'transparent','box-shadow': '0px 0px 0px 0px #CECDCD', width:'auto'}
        });
    }

    /* renders the toast item used */
    render_toast_item(message){
        var width = this.props.app_state.width
        if(width > 330){
        width = 330
        }
        return (
            <div>
                <div style={{'background-color':this.props.theme['toast_background_color'], 'border-radius': '20px', 'box-shadow': '0px 0px 2px 1px '+this.props.theme['card_shadow_color'],'padding': '3px 3px 3px 3px','display': 'flex','flex-direction': 'row', width: width-40, backgroundImage: `${this.props.linear_gradient_text(this.props.theme['toast_background_color'])}, url(${this.props.get_default_background()})`, backgroundRepeat: 'no-repeat'}}>
                    <div style={{'padding': '10px 0px 5px 5px','display': 'flex','align-items': 'center', height:35}}> 
                        <img src={this.props.theme['alert_icon']} style={{height:25,width:'auto','scale': '0.9'}} />
                    </div>
                    <div style={{'padding': '0px 0px 0px 8px', 'margin':'5px 0px 0px 0px','display': 'flex','align-items': 'center'}}>
                        <p style={{'font-size': '13px', 'color':this.props.theme['primary_text_color'],'text-shadow': '-0px -0px 0px #A1A1A1', 'margin':'0px', 'font-family': this.props.app_state.font}}>{message}</p>
                    </div>
                </div>
            </div>
        );
    }


    when_view_image_clicked(index, images){
        this.props.when_view_image_clicked(index, images)
    }

    when_edit_job_tapped(){
        this.props.when_edit_job_tapped(this.props.app_state.created_object_array[this.state.selected_job_post_item])
    }

    open_mint_burn_token_ui(item){
        this.props.show_mint_token_bottomsheet(item);
    }

    open_transfer_ui(item){
        this.props.show_transfer_bottomsheet(item)
    }

    open_enter_contract_ui(item){
        this.props.show_enter_contract_bottomsheet(item)
    }

    open_extend_contract_ui(item){
        this.props.show_extend_contract_bottomsheet(item)
    }

    open_exit_contract_ui(item){
        this.props.show_exit_contract_bottomsheet(item)
    }

    open_new_proposal_ui(item){
        this.props.show_new_proposal_bottomsheet(item)
    }

    open_vote_proposal_ui(item){
        this.props.show_vote_proposal_bottomsheet(item)
    }

    open_sumbit_proposal_ui(item){
        this.props.show_submit_proposal_bottomsheet(item)
    }

    open_pay_subscription_ui(item){
        this.props.show_pay_subscription_bottomsheet(item)
    }

    open_cancel_subscription_ui(item){
        this.props.show_cancel_subscription_bottomsheet(item)
    }

    open_collect_subscription_ui(item){
        this.props.show_collect_subscription_bottomsheet(item)
    }

    open_modify_subscription_ui(item){
        this.props.show_modify_subscription_bottomsheet(item)
    }

    open_modify_contract_ui(item){
        this.props.show_modify_contract_bottomsheet(item)
    }

    open_modify_token_ui(item){
        this.props.show_modify_token_bottomsheet(item)
    }

    open_exchange_transfers_ui(item){
        this.props.show_exchange_transfer_bottomsheet(item)
    }

    open_force_exit_ui(item){
        this.props.show_force_exit_bottomsheet(item)
    }

    open_archive_proposal_ui(item){
        this.props.show_archive_proposal_bottomsheet(item)
    }
    
    open_freeze_unfreeze_ui(item){
        this.props.show_freeze_unfreeze_bottomsheet(item)
    }

    open_authmint_ui(item){
        this.props.show_authmint_bottomsheet(item)
    }

    open_moderator_ui(item){
        this.props.show_moderator_bottomsheet(item)
    }

    open_respond_to_job_ui(item){
        this.props.show_respond_to_job_bottomsheet(item)
    }

    view_application_contract(item){
        this.props.show_view_application_contract_bottomsheet(item)
    }

    view_bag_application_contract(item){
        this.props.show_view_bag_application_contract_bottomsheet(item)
    }

    open_direct_purchase(item){
        this.props.show_direct_purchase_bottomsheet(item)
    }

    open_give_awards(item){
        this.props.show_give_award_bottomsheet(item)
    }

    open_rpc_settings(item){
        this.props.show_rpc_settings_bottomsheet(item)
    }

    open_royalty_staging(item){
        this.props.show_stage_royalties_bottomsheet(item)
    }

    open_view_posted_royalty_staging(staging_data, token_item){
        this.props.show_view_staged_royalties_bottomsheet(staging_data, token_item)
    }

    async when_discography_audio_item_clicked(object){
        var id = object['id']
        var e5 = object['e5']
        this.setState({selected_audio_item: id+e5})
        this.set_detail_data()
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1264k']/* 'audioport' */)
        this.reset_post_detail_object()
        var viewed_audios_clone = this.state.viewed_audios.slice()
        var pos = viewed_audios_clone.indexOf(id)
        if(pos == -1){
            viewed_audios_clone.push(id)
            this.setState({viewed_audios: viewed_audios_clone})
            this.update_cookies()
        }

        this.props.fetch_uploaded_files_for_object(object)
        this.props.get_objects_messages(id, e5)
        this.props.get_post_award_data(id, e5)
        this.props.get_object_censored_keywords_and_accounts(object)

        await this.props.fetch_objects_to_load_from_searched_tags(object['ipfs'].entered_indexing_tags, this.get_selected_page(), '', [object['e5']+':'+object['author']])
    }

    async when_discography_video_item_clicked(object){
        var id = object['id']
        var e5 = object['e5']

        this.setState({selected_video_item: id+e5})
        this.set_detail_data()
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1264p']/* 'videoport' */)
        this.reset_post_detail_object()
        var viewed_videos_clone = this.state.viewed_videos.slice()
        var pos = viewed_videos_clone.indexOf(id)
        if(pos == -1){
            viewed_videos_clone.push(id)
            this.setState({viewed_videos: viewed_videos_clone})
            this.update_cookies()
        }

        this.props.fetch_uploaded_files_for_object(object)
        this.props.get_objects_messages(id, e5)
        this.props.get_post_award_data(id, e5)
        this.props.get_object_censored_keywords_and_accounts(object)

        await this.props.fetch_objects_to_load_from_searched_tags(object['ipfs'].entered_indexing_tags, this.get_selected_page(), '', [object['e5']+':'+object['author']])
    }

    when_catalogue_storefront_item_clicked(object){
        var id = object['id']
        var e5 = object['e5']
        this.setState({selected_storefront_item: id+e5})
        this.add_to_tab(id+e5, id, 'e', this.props.app_state.loc['1215']/* 'storefront' */)
        this.reset_post_detail_object()
        var viewed_storefront_clone = this.state.viewed_stores.slice()
        var pos = viewed_storefront_clone.indexOf(id)
        if(pos == -1){
            viewed_storefront_clone.push(id)
            this.setState({viewed_stores: viewed_storefront_clone})
            this.update_cookies()
        }

        this.props.fetch_uploaded_files_for_object(object)
        this.props.get_direct_purchase_events(id, e5)
        this.props.get_objects_messages(id, e5)
        this.props.get_object_censored_keywords_and_accounts(object)
        
    }




    

    is_in_pinned_section(){
        if(this.state.page == 'm'){
            return false
        }else
        if(this.state.page == '?'){
            var selected_item = this.get_selected_item(this.state.work_page_tags_object, this.state.work_page_tags_object['i'].active)

            if(selected_item == this.props.app_state.loc['1222']/* 'pinned' */){
                return true
            } 
            return false
        }
        else if(this.state.page == 'e'){
            var selected_item = this.get_selected_item(this.state.explore_page_tags_object, this.state.explore_page_tags_object['i'].active)

            if(selected_item == this.props.app_state.loc['1222']/* 'pinned' */){
                return true
            } 
            return false
        }
        else if(this.state.page == 'w'){
            var selected_item = this.get_selected_item(this.state.wallet_page_tags_object, this.state.wallet_page_tags_object['i'].active)

            if(selected_item == this.props.app_state.loc['1222']/* 'pinned' */){
                return true
            } 
            return false
        }
        return false
    }

    pin_bag(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_bag_clone = this.state.pinned_bags.slice()
        var pos = pinned_bag_clone.indexOf(id)
        if(pos == -1){
            pinned_bag_clone.push(id)
            this.setState({pinned_bags: pinned_bag_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1235']/* 'Bag Pinned.' */,900)
        }else{
            pinned_bag_clone.splice(pos, 1)
            this.setState({pinned_bags: pinned_bag_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1236']/* 'Bag Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_channel(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_channel_clone = this.state.pinned_channels.slice()
        var pos = pinned_channel_clone.indexOf(id)
        if(pos == -1){
            pinned_channel_clone.push(id)
            this.setState({pinned_channels: pinned_channel_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1237']/* 'Channel Pinned' */,900)
        }else{
            pinned_channel_clone.splice(pos, 1)
            this.setState({pinned_channels: pinned_channel_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1238']/* 'Channel Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_item(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_item.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_item: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1239']/* 'Item Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_item: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1240']/* 'Item Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        } 
    }

    pin_post(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_post.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_post: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1241']/* 'Post Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_post: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1242']/* 'Post Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }  
    }

    pin_subscription(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_subscriptions.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_subscriptions: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1243']/* 'Subscription Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_subscriptions: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1244']/* 'Subscription Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        } 
    }

    pin_proposal(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_proposal.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_proposal: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1245']/* 'Proposal Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_proposal: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1246']/* 'Proposal Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_contractor(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_contractor.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_contractor: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1247']/* 'Contractor Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_contractor: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1248']/* 'Contractor Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_contract(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_contract.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            // console.log('pinning contract')
            pinned_item_clone.push(id)
            this.setState({pinned_contract: pinned_item_clone})
            this.update_cookies()
            
            this.props.notify(this.props.app_state.loc['1249']/* 'Contract Pinned' */,900)
        }else{
            // console.log('unpinning contract')
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_contract: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1250']/* 'Contract Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_job(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_job.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_job: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1251']/* 'Job Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_job: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1252']/* 'Job Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_audio(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_audios.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_audios: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264n']/* 'Audiopost Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_audios: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264o']/* 'Audiopost Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_video(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_videos.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_videos: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264q']/* 'Videopost Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_videos: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264r']/* 'Videopost Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_nitro(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_nitros.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_nitros: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264u']/* 'Nitro-post Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_nitros: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264v']/* 'Nitro-post Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_bill(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_bills.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_bills: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['3071e']/* 'Bill Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_bills: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['3071f']/* 'Bill Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_poll(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_item_clone = this.state.pinned_polls.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({pinned_polls: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264ap']/* 'Poll Pinned' */,900)
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({pinned_polls: pinned_item_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264aq']/* 'Poll Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_token(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_data_clone = this.state.pinned_tokens.slice()
        var pos = pinned_data_clone.indexOf(id)
        if(pos == -1){
            pinned_data_clone.push(id)
            this.setState({pinned_tokens: pinned_data_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264bd']/* 'Exchange Pinned.' */,900)
        }else{
            pinned_data_clone.splice(pos, 1)
            this.setState({pinned_tokens: pinned_data_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264be']/* 'Exchange Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_certificate(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_data_clone = this.state.pinned_certificates.slice()
        var pos = pinned_data_clone.indexOf(id)
        if(pos == -1){
            pinned_data_clone.push(id)
            this.setState({pinned_certificates: pinned_data_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['3098c']/* 'Certificate Pinned.' */,900)
        }else{
            pinned_data_clone.splice(pos, 1)
            this.setState({pinned_certificates: pinned_data_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['3098d']/* 'Certificate Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    pin_crossexchange(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        this.add_item_to_all_pinns(item)
        var id = item['id']
        var pinned_data_clone = this.state.pinned_crossexchanges.slice()
        var pos = pinned_data_clone.indexOf(id)
        if(pos == -1){
            pinned_data_clone.push(id)
            this.setState({pinned_crossexchanges: pinned_data_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264bz']/* 'Cross-Exchange Pinned.' */,900)
        }else{
            pinned_data_clone.splice(pos, 1)
            this.setState({pinned_crossexchanges: pinned_data_clone})
            this.update_cookies()
            this.props.notify(this.props.app_state.loc['1264ca']/* 'Cross-Exchange Unpinned' */,900)

            if(this.is_in_pinned_section()){
                if(this.props.screensize == 's'){
                    this.open_view_object_bottomsheet()
                }
            }
        }
    }

    add_item_to_all_pinns(item){
        var id = item['e5_id']
        var pinned_item_clone = this.state.all_pinns.slice()
        var pos = pinned_item_clone.indexOf(id)
        if(pos == -1){
            pinned_item_clone.push(id)
            this.setState({all_pinns: pinned_item_clone})
            this.update_cookies()
        }else{
            pinned_item_clone.splice(pos, 1)
            this.setState({all_pinns: pinned_item_clone})
            this.update_cookies()
        }
        this.props.when_update_pinns_tapped(item)
    }

    is_item_pinned(item){
        var id = item['e5_id'];
        var pos = this.state.all_pinns.indexOf(id)
        return pos != -1;
    }

    auto_stack_subscription(item){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.render_top_notification(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return;
        }
        const id = item['e5_id']
        const auto_stack_clone = this.state.auto_stack.slice()
        var pos = auto_stack_clone.indexOf(id)
        if(pos == -1){
            auto_stack_clone.push(id)
            this.setState({auto_stack: auto_stack_clone})
            this.update_cookies()
            this.render_top_notification(this.props.app_state.loc['2695r']/* 'Subscription Added.' */, 5000)
        }else{
            auto_stack_clone.splice(pos, 1)
            this.setState({auto_stack: auto_stack_clone})
            this.update_cookies()
            this.render_top_notification(this.props.app_state.loc['2695s']/* 'Subscription Removed.' */, 5000)
        }
    }











    add_id_to_contacts(account_id, item){
        this.props.show_dialog_bottomsheet({'account':account_id, 'e5':item['e5'], 'message': item}, 'account_options')
    }

    async get_recipient_id(recipient){
        await this.props.get_account_id_from_alias(recipient)
        var obj = this.get_all_sorted_objects_mappings(this.props.app_state.alias_owners)
        var id = (obj[recipient] == null ? recipient : obj[recipient])
        return id
    }

    async get_recipient_e5(recipient){
        await this.props.get_account_id_from_alias(recipient)
        var e5s = this.props.app_state.e5s['data']
        var recipients_e5 = this.props.app_state.selected_e5
        for (let i = 0; i < e5s.length; i++) {
            var e5 = e5s[i]
            if(this.props.app_state.alias_owners[e5] != null){
                var id = this.props.app_state.alias_owners[e5][recipient]
                if(id != null && !isNaN(id)){
                    recipients_e5 = e5
                }
            }
        }
        return recipients_e5
    }

    async show_account_details(alias){
        this.render_top_notification(this.props.app_state.loc['1264bt'], 1000);
        const account_id = await this.get_recipient_id(alias)
        const account_e5 = await this.get_recipient_e5(alias)
        this.props.show_dialog_bottomsheet({'account':account_id, 'e5':account_e5}, 'account_options')
    }

    render_dialog_ui(){
        return(
            <Dialog PaperProps={{ sx: { borderRadius: "15px" } }} onClose = {() => this.cancel_dialog_box()} open = {this.state.confirmation_dialog_box}>
                <div style={{'padding': '10px', 'background-color':this.props.theme['send_receive_ether_background_color']}}>
                    <h3 style={{'margin':'0px 0px 5px 10px', 'color':this.props.theme['primary_text_color']}}>{this.props.app_state.loc['1253']/* Confirmation */}</h3>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['1254']/* 'Add To Contacts Confirmation' */, 'details':this.props.app_state.loc['1255']/* 'Confirm that you want to add the account ' */+this.state.contact_to_add+this.props.app_state.loc['1256']/* ' to your contacts' */, 'size':'s'})}

                    <div style={{height: 10}}/>
                    <div onClick={() => this.when_add_to_contacts_confirmation_received()}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['1257']/* 'Add to Contacts' */, 'action':''})}
                    </div>
                </div>
                
            </Dialog>
        )
    }

    cancel_dialog_box(){
        this.setState({confirmation_dialog_box: false})
    }

    when_add_to_contacts_confirmation_received(){
        this.setState({confirmation_dialog_box: false})
        this.props.add_account_to_contacts(this.state.contact_to_add)
    }





    render_page_tabs(){
        var items = [].concat(this.state.tabs).reverse()
        var background_color = this.props.theme['card_background_color']

        if(this.props.app_state.visible_tabs == 'e') return;

        if(items.length == 0){
            items = [1, 2, 3]
            return(
                <div style={{'margin':'3px 0px 0px 10px','padding': '0px 0px 0px 0px', 'background-color': 'transparent', height:48}}>
                    <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                        {items.map((item, index) => (
                            <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                                <div style={{height:47, width:97, 'background-color': background_color, 'border-radius': '8px','padding':'10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                                    <div style={{'margin':'0px 0px 0px 0px'}}>
                                        <img src={this.props.app_state.theme['letter']} style={{height:20 ,width:'auto'}} />
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )
        }
        return(
            <div style={{'margin':'3px 0px 0px 10px','padding': '0px 0px 0px 0px', 'background-color': 'transparent', height:48}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=>this.when_tab_clicked(item)}>
                            {this.render_tab_item(item)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    truncate(source, size) {
        return source.length > size ? source.slice(0, size - 1) + "…" : source;
    }


    get_object_details(tem){
        if(tem['selected_tag'] == this.props.app_state.loc['1196']/* 'jobs' */){
            var chain_jobs = this.get_all_sorted_objects(this.props.app_state.created_jobs)
            var socket_jobs = this.get_all_sorted_objects(this.props.app_state.socket_created_jobs)
            const all_jobs = this.sortByAttributeDescending(chain_jobs.concat(socket_jobs), 'timestamp')
            var object = this.get_item_in_array2(tem['e5_id'], all_jobs)
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1197']/* 'contracts' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_contracts))
            if(object != null && object['ipfs'] != null){
                return object['ipfs'].entered_title_text
            }else{
                return tem['e5_id']
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1198']/* 'contractors' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_contractors))
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1199']/* 'proposals' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.my_proposals))
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1200']/* 'subscriptions' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_subscriptions))
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1213']/* 'posts' */){
            var chain_posts = this.get_all_sorted_objects(this.props.app_state.created_posts)
            var socket_posts = this.get_all_sorted_objects(this.props.app_state.socket_created_posts)
            const all_posts = this.sortByAttributeDescending(chain_posts.concat(socket_posts), 'timestamp')
            var object = this.get_item_in_array2(tem['e5_id'], all_posts)
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1214']/* 'channels' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_channels))
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1215']/* 'storefront' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_stores))
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1216']/* 'bags' */){
            var chain_bags = this.get_all_sorted_objects(this.props.app_state.created_bags)
            var socket_bags = this.get_all_sorted_objects(this.props.app_state.socket_created_bags)
            const all_posts = this.sortByAttributeDescending(chain_bags.concat(socket_bags), 'timestamp')
            var object = this.get_item_in_array2(tem['e5_id'], all_posts)
            if(object != null && object['ipfs'] != null){
                return object['ipfs'].delivery_location
            }else{
                return tem['id']
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1218']/* 'ends' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_tokens))
            if(object != null && object['ipfs'] != null){
                return object['ipfs'].entered_title_text
            }else{
                return tem['e5_id']
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1219']/* 'spends' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_tokens))
            if(object != null && object['ipfs'] != null){
                return object['ipfs'].entered_title_text
            }else{
                return tem['e5_id']
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264k']/* 'audioport' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_audios))
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264p']/* 'videoport' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_videos))
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264s']/* 'nitro' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_nitros))
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264ai']/* bills */){
            var chain_posts = this.get_all_sorted_objects(this.props.app_state.created_bills)
            var socket_posts = this.get_all_sorted_objects(this.props.app_state.socket_created_bills)
            const all_bills = this.sortByAttributeDescending(chain_posts.concat(socket_posts), 'timestamp')
            var object = this.get_item_in_array2(tem['e5_id'], all_bills)
            if(object != null){
                return object['ipfs'].identifier
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1201']/* 'mail' */){
            var object = this.get_item_in_array2(tem['e5_id'], this.get_all_mail())
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264ao']/* 'polls' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_polls))
            if(object != null){
                return object['ipfs'].entered_title_text
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264bw']/* 'certificates' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_certificates))
            if(object != null && object['ipfs'] != null){
                return object['ipfs'].entered_title_text
            }else{
                return tem['e5_id']
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_crossexchanges))
            if(object != null && object['ipfs'] != null){
                return object['ipfs'].entered_title_text
            }else{
                return tem['e5_id']
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264bo']/* 'direct-message 💬' */){
            const get_convo_in_array = (object_array, id) => {
                var object = object_array.find(x => x['convo_id'] === id);
                return object
            }
            var object = get_convo_in_array(this.get_my_direct_message_objects(), tem['e5_id']);
            if(object != null){
                const recipient = this.get_account_alias(object['account_id'], object['account_e5'])
                return this.props.app_state.loc['1264cc']/* 'With $' */.replace('$',recipient)
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1217']/* 'ethers ⚗️' */){
            const state_list = this.props.app_state.ether_data
            const ether_obj = state_list.find(e => e['symbol'] == tem['e5_id'])
            if(ether_obj != null) return ether_obj['name']
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264j']/* 'coins 🪙' */){
            const coins = this.props.app_state.coins
            return coins[tem['e5_id']]['name'];
        }
        
        return ''
    }

    get_account_alias(sender, e5){
        if(sender == this.props.app_state.user_account_id[e5]){
            return this.props.app_state.loc['2785']/* 'You' */
        }else{
            var alias = (this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender] == null ? sender : this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender])
            return alias
        }
    }

    render_tab_item(item){
        if(this.is_tab_active(item)){
            return(
                <div>
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '0px 5px 3px 5px'}}/>
                    {this.render_detail_item('3', {'title':this.get_title(item), 'details':this.truncate(this.get_object_details(item), 15), 'size':'s', 'padding':'5px 12px 5px 12px', 'title_image':item['image'], 'text_image_size':12, 'text_image_border_radius':'4px'})}
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_detail_item('3', {'title':this.get_title(item), 'details':this.truncate(this.get_object_details(item), 15), 'size':'s', 'padding':'5px 12px 5px 12px', 'title_image':item['image'], 'text_image_size':12, 'text_image_border_radius':'4px'})}
                </div>
            )
        }
    }

    get_title(item){
        var obj = {}
        obj[this.props.app_state.loc['1197']/* contracts */] = '📑'
        obj[this.props.app_state.loc['1196']/* jobs */] = '💼'
        obj[this.props.app_state.loc['1198']/* contractors */] = '👷🏻‍♀️'
        obj[this.props.app_state.loc['1215']/* storefront */] = ''/* '🏪' */
        obj[this.props.app_state.loc['1200']/* subscriptions */] = '🎫'
        obj[this.props.app_state.loc['1213']/* posts */] = '📰'
        obj[this.props.app_state.loc['1214']/* channels */] = '📡'
        obj[this.props.app_state.loc['1258']/* E5tokens */] = '🪙'
        obj[this.props.app_state.loc['1259']/* externals */] = '🌕'
        obj[this.props.app_state.loc['1199']/* proposals */] = '🧎'
        obj[this.props.app_state.loc['1201']/* mail */] = '📬'
        obj[this.props.app_state.loc['1216']/* bags */] = '🛍'
        obj[this.props.app_state.loc['1218']/* ends */] = ''/* '☝️' */
        obj[this.props.app_state.loc['1219']/* spends */] = ''/* '🫰' */
        obj[this.props.app_state.loc['1264k']/* audioport */] = ''/* '🎧' */
        obj[this.props.app_state.loc['1264p']/* 'videoport' */] = ''/* '📺' */
        obj[this.props.app_state.loc['1264s']/* 'nitro' */] = ''/* '🛰️' */
        obj[this.props.app_state.loc['1264ai']/* bills */] = '🧾'
        obj[this.props.app_state.loc['1264ao']/* 'polls' */] = '📊'
        obj[this.props.app_state.loc['1264bw']/* 'certificates' */] = '📜'
        obj[this.props.app_state.loc['1264bx']/* 'cross-exchanges' */] = '✚'
        obj[this.props.app_state.loc['1264bo']/* 'direct-message 💬' */] = '💬'
        obj[this.props.app_state.loc['1217']/* 'ethers ⚗️' */] = ''/* '⚗️' */
        obj[this.props.app_state.loc['1264j']/* 'coins 🪙' */] = ''/* '🪙' */

        return `${obj[item['selected_tag']]} ${item['selected_tag'].replace(/[\p{Extended_Pictographic}\p{Emoji_Component}\uFE0F\u200D]/gu, '')}`
    }

    is_tab_active(tem){
        var is_tab_active = false
        if(tem['selected_tag'] == this.props.app_state.loc['1196']/* 'jobs' */){
            var selected_item = this.state.selected_job_post_item
            var detail_selected_tag = this.state.detail_selected_tag == 'e' ? 'jobs' : this.state.detail_selected_tag
            if(detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1197']/* 'contracts' */){
            var selected_item = this.state.selected_contract_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1198']/* 'contractors' */){
            var selected_item = this.state.selected_contractor_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1199']/* 'proposals' */){
            var selected_item = this.state.selected_proposal_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1200']/* 'subscriptions' */){
            var selected_item = this.state.selected_subscription_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1213']/* 'posts' */){
            var selected_item = this.state.selected_post_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1214']/* 'channels' */){
            var selected_item = this.state.selected_channel_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1215']/* 'storefront' */){
            var selected_item = this.state.selected_storefront_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1216']/* 'bags' */){
            var selected_item = this.state.selected_bag_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1218']/* 'ends' */){
            var selected_item = this.state.selected_end_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1219']/* 'spends' */){
            var selected_item = this.state.selected_spend_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264k']/* 'audioport' */){
            var selected_item = this.state.selected_audio_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264p']/* 'videoport' */){
            var selected_item = this.state.selected_video_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264s']/* 'nitro' */){
            var selected_item = this.state.selected_nitro_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264ai']/* bills */){
            var selected_item = this.state.selected_bill_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1201']/* 'mail' */){
            var selected_item = this.state.selected_mail_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264ao']/* 'polls' */){
            var selected_item = this.state.selected_poll_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264bw']/* 'certificates' */){
            var selected_item = this.state.selected_certificate_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
            var selected_item = this.state.selected_crossexchange_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264bo']/* 'direct-message 💬' */){
            var selected_item = this.state.selected_direct_message_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1217']/* 'ethers ⚗️' */){
            var selected_item = this.state.selected_ether_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264j']/* 'coins 🪙' */){
            var selected_item = this.state.selected_coin_item
            if(this.state.detail_selected_tag == tem['selected_tag']){
                if(selected_item == tem['e5_id']){
                    is_tab_active = true
                }
            }
        }
        
        

        return is_tab_active;
    }


    when_tab_clicked(item){
        let me = this;
        if(Date.now() - this.last_all_click_time < 200){
            //double tap
            me.remove_tab_item(item)
            clearTimeout(this.all_timeout);
        }else{
            this.all_timeout = setTimeout(function() {
                clearTimeout(this.all_timeout);
                // single tap
                me.focus_tab(item)
            }, 200);
        }
        this.last_all_click_time = Date.now();
    }

    remove_tab_item(item){
        var cloned_array = this.state.tabs.slice()
        const index = cloned_array.indexOf(item);
        if (index > -1) { // only splice array when item is found
            cloned_array.splice(index, 1); // 2nd parameter means remove one item only

            var prev_index = index -1;
            if(this.is_tab_active(item) && prev_index > -1){
                this.focus_tab(this.state.tabs[prev_index])
            }
            this.setState({tabs: cloned_array})
            this.update_cookies()
        }
    }

    focus_tab(tem){
        if(tem['selected_tag'] == this.props.app_state.loc['1196']/* 'jobs' */){
            this.setState({detail_page: tem['selected_page'], detail_selected_tag: tem['selected_tag'], selected_job_post_item:  tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1197']/* 'contracts' */){
            var object = this.get_item_in_array2(tem['e5_id'], this.get_all_sorted_objects(this.props.app_state.created_contracts))
            if(object != null ) this.props.set_extra_contract_data(object);
            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_contract_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1198']/* 'contractors' */){
            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_contractor_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1199']/* 'proposals' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.my_proposals))
            if(object != null){
                this.props.load_extra_proposal_data(object)
            }
            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_proposal_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1200']/* 'subscriptions' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_subscriptions))
            if(object != null) this.props.set_extra_subsctiption_data(object);
            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_subscription_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1213']/* 'posts' */){
           this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_post_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1214']/* 'channels' */){
           this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_channel_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1215']/* 'storefront' */){
            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_storefront_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1216']/* 'bags' */){
            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_bag_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1218']/* 'ends' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_tokens))
            if(object != null) this.props.load_extra_token_data(object);

            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_end_item: tem['e5_id'] })
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1219']/* 'spends' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_tokens))
            if(object != null) this.props.load_extra_token_data(object);

           this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_spend_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264k']/* 'audioport' */){
           this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_audio_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264p']/* 'videoport' */){
           this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_video_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264s']/* 'nitro' */){
           this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_nitro_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264ai']/* bills */){
            var chain_posts = this.get_all_sorted_objects(this.props.app_state.created_bills)
            var socket_posts = this.get_all_sorted_objects(this.props.app_state.socket_created_bills)
            const all_bills = this.sortByAttributeDescending(chain_posts.concat(socket_posts), 'timestamp')

            var object = this.get_item_in_array2(tem['e5_id'], all_bills)
            if(object != null) this.props.perform_bill_object_payment_search(object);

            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_bill_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1201']/* 'mail' */){
            var object = this.get_item_in_array2(tem['e5_id'], this.get_all_mail())
            if(object != null) this.props.get_mail_messages(object);

            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_mail_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264ao']/* 'polls' */){
            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_poll_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264bw']/* 'certificates' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_certificates))
            if(object != null) this.props.load_extra_token_data(object);

            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_certificate_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264bx']/* 'cross-exchanges' */){
            var object = this.get_item_in_array2(tem['e5_id'],this.get_all_sorted_objects(this.props.app_state.created_crossexchanges))
            if(object != null) this.props.load_extra_token_data(object);

            this.setState({detail_page: tem['selected_page'], detail_selected_tag:tem['selected_tag'], selected_crossexchange_item: tem['e5_id']})
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264bo']/* 'direct-message 💬' */){
            const get_convo_in_array = (object_array, id) => {
                var object = object_array.find(x => x['convo_id'] === id);
                return object
            }
            var object = get_convo_in_array(this.get_my_direct_message_objects(), tem['e5_id']);
            if(object != null)this.props.reload_all_messages(object, true);

            this.setState({
                detail_page: tem['selected_page'], 
                detail_selected_tag:tem['selected_tag'], 
                selected_direct_message_item: tem['e5_id']
            })
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1217']/* 'ethers ⚗️' */){
            this.setState({
                detail_page: tem['selected_page'], 
                detail_selected_tag:tem['selected_tag'], 
                selected_ether_item: tem['e5_id']
            })
        }
        else if(tem['selected_tag'] == this.props.app_state.loc['1264j']/* 'coins 🪙' */){
            this.setState({
                detail_page: tem['selected_page'], 
                detail_selected_tag:tem['selected_tag'], 
                selected_coin_item: tem['e5_id']
            })
        }
        
    }


    open_e5_link(item, object){
        this.props.enable_tabs()
        var me = this;
        setTimeout(function() {
            me.add_to_tab(object['e5_id'], object['id'])
        }, (1 * 500));

        setTimeout(function() {
            me.check_if_link_is_visible(item)
        }, (1 * 900));
    }

    check_if_link_is_visible(item){
        if(item['type'] == 'post'){
            var all_posts = this.get_all_sorted_objects(this.props.app_state.created_posts)
            var post = this.get_item_in_array2(item['id']+item['e5'], all_posts)
            if(post == null){
                this.props.notify(this.props.app_state.loc['1264a']/* That link is unavailable. */)
            }
            else{
                if(this.is_post_taken_down_for_sender(post)){
                    this.props.notify(this.props.app_state.loc['1264a']/* That link is unavailable. */)
                    return;
                }
                if(!this.should_show_post_if_masked_for_outsiders(post)){
                    this.props.notify(this.props.app_state.loc['1264a']/* That link is unavailable. */)
                    return;
                }
                var required_subscriptions = post['ipfs'].selected_subscriptions
                if(required_subscriptions == null) {
                    this.open_link(item)
                }
                if(this.check_if_sender_has_paid_subscriptions(required_subscriptions)){
                   this.open_link(item) 
                }else{
                    this.show_post_item_preview_with_subscription(post)
                }
            }
        }
        else if(item['type'] == 'contractor'){
            var contractors = this.get_all_sorted_objects(this.props.app_state.created_contractors)
            var post = this.get_item_in_array2(item['id']+item['e5'], contractors)
            if(post == null){
                this.props.notify(this.props.app_state.loc['1264a']/* That link is unavailable. */)
            }
            else{
                if(this.is_post_taken_down_for_sender(post)){
                    this.props.notify(this.props.app_state.loc['1264a']/* That link is unavailable. */)
                    return;
                }else{
                    this.open_link(item)
                }
            }
        }
        else if(item['type'] == 'job'){
            var jobs = this.get_all_sorted_objects(this.props.app_state.created_jobs)
            var post = this.get_item_in_array2(item['id']+item['e5'], jobs)
            if(post == null){
                this.props.notify(this.props.app_state.loc['1264a']/* That link is unavailable. */)
            }
            else{
                if(this.is_post_taken_down_for_sender(post)){
                    this.props.notify(this.props.app_state.loc['1264a']/* That link is unavailable. */)
                    return;
                }else{
                    this.open_link(item)
                }
            }
        }
        else if(item['type'] == 'storefront'){
            var storefronts = this.get_all_sorted_objects(this.props.app_state.created_stores)
            var post = this.get_item_in_array2(item['id']+item['e5'], storefronts)
            if(post == null){
                this.props.notify(this.props.app_state.loc['1264a']/* That link is unavailable. */)
            }
            else{
                if(!this.is_item_listed(post)){
                    this.props.notify(this.props.app_state.loc['1264a']/* That link is unavailable. */)
                    return;
                }else{
                    this.open_link(item)
                }
            }
        }
        else{
            this.open_link(item)
        }
    }

    is_post_taken_down_for_sender(object){
        var post_author = object['event'].returnValues.p5
        var me = this.props.app_state.user_account_id[object['e5']]
        if(me == null) me = 1
        if(post_author == me) return false

        if(object['ipfs'].get_take_down_option == null) return false
        var selected_take_down_option = this.get_selected_item2(object['ipfs'].get_take_down_option, 'e')
        if(selected_take_down_option == 1) return true
    }

    get_selected_item2(object, option){
        return object[option][2][0]
    }

    is_item_listed(object){
        if(object['ipfs'].get_storefront_item_listing_option == null) return true

        var selected_option = this.get_selected_item2(object['ipfs'].get_storefront_item_listing_option, 'e')
        var myid = this.props.app_state.user_account_id[object['e5']]
        if(myid == null) myid = 1
        if(selected_option == 2 && object['event'].returnValues.p5 != myid){
            return false
        }
        return true
    }

    check_if_sender_has_paid_subscriptions(required_subscriptions){
        var has_sender_paid_all_subs = true
        required_subscriptions.forEach(subscription_id => {
            var subscription_item = this.get_all_sorted_objects_mappings(this.props.app_state.created_subscription_object_mapping)[subscription_id]
            if(subscription_item == null) return false
            if(subscription_item['payment'] == 0){
                has_sender_paid_all_subs = false
            }
        });

        return has_sender_paid_all_subs
    }

    should_show_post_if_masked_for_outsiders(object){
        var selected_option = this.is_post_marked_as_masked_for_outsiders(object)
        if(selected_option == false) return true
        else{
            var me = this.props.app_state.user_account_id[object['e5']]
            if(me == null) me = 1
            if(me <1000){
                return false
            }else{
                return true
            }
        }
    }

    is_post_marked_as_masked_for_outsiders(object){
        if(object['ipfs'].get_masked_from_outsiders_option == null) return false
        var selected_masked_option = this.get_selected_item2(object['ipfs'].get_masked_from_outsiders_option, 'e')
        if(selected_masked_option == 1) return true
        else return false
    }

    open_link(item){
        var obj = {'contract':['?','contracts'],'channel':['e','channels'],'contractor':['?','contractors'],'job':['?','jobs'],'post':['e','posts'],'proposal':['?','proposals'],'storefront':['e','storefront'],'subscription':['?','subscriptions'],'token':['w',this.get_token_type_if_token(item)],}

        var selected_page = obj[item['type']][0]
        var selected_tag = obj[item['type']][1]

        this.setState({detail_page:selected_page, detail_selected_tag:selected_tag})
        this.add_link_to_tab(item['id']+item['e5'], item['id'], selected_page, selected_tag)

        var tem = selected_tag;
        if(tem == this.props.app_state.loc['1196']/* 'jobs' */){
            this.setState({selected_job_post_item:  item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1197']/* 'contracts' */){
            this.setState({selected_contract_item: item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1198']/* 'contractors' */){
            this.setState({selected_contractor_item: item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1199']/* 'proposals' */){
            this.setState({selected_proposal_item: item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1200']/* 'subscriptions' */){
            this.setState({selected_subscription_item: item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1213']/* 'posts' */){
           this.setState({selected_post_item: item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1214']/* 'channels' */){
           this.setState({selected_channel_item: item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1215']/* 'storefront' */){
            this.setState({selected_storefront_item: item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1216']/* 'bags' */){
            this.setState({selected_bag_item: item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1218']/* 'ends ☝️' */){
            this.setState({selected_end_item: item['id']+item['e5']})
        }
        else if(tem == this.props.app_state.loc['1219']/* 'spends 🫰' */){
           this.setState({selected_spend_item: item['id']+item['e5']})
        }

    }


    get_token_type_if_token(item){
        var obj = this.get_item_in_array2(item['id']+item['e5'], this.get_all_sorted_objects(this.props.app_state.created_tokens))

        if(obj != null){
            if(obj['data'][0][3/* <3>token_type */] == 3){
                return this.props.app_state.loc['1218']/* 'ends ☝️' */
            }else{
                return this.props.app_state.loc['1219']/* 'spends 🫰' */
            }
        }
    }

    add_link_to_tab(object_e5_id, object_id, selected_page, selected_tag){
        var clone = this.state.tabs.slice()

        if(this.does_tabs_contain_id(object_e5_id)){
            for(var i=0; i<clone.length; i++){
                if(clone[i]['e5_id'] == object_e5_id){
                    const index = i;
                    clone.splice(index, 1); // 2nd parameter means remove one item only
                }
            }
        }
        
        var obj = {'selected_tag':selected_tag, 'selected_page':selected_page, 'e5_id':object_e5_id, 'id':object_id}
        clone.push(obj)

        var me = this;
        setTimeout(function() {
            me.setState({tabs: clone})
            me.update_cookies()
        }, (1 * 100));

    }






    open_notification_link(id, e5, type){
        var obj = {'contract':['?','contracts'], 'mail':['?', 'mail'],'contractor':['?','contractors'],'job':['?','jobs'],'storefront':['e','storefront'],'bag':['e','bags'],'token':['w',this.get_token_type(id, e5)],}

        var selected_page = obj[type][0]
        var selected_tag = obj[type][1]
        var e5_id = id+e5

        this.setState({detail_page:selected_page, detail_selected_tag:selected_tag})
        
        if(selected_tag == this.props.app_state.loc['1196']/* 'jobs' */){
            this.setState({selected_job_post_item:  e5_id})
        }
        else if(selected_tag == this.props.app_state.loc['1197']/* 'contracts' */){
            this.setState({selected_contract_item: e5_id})
        }
        else if(selected_tag == this.props.app_state.loc['1198']/* 'contractors' */){
            this.setState({selected_contractor_item: e5_id})
        }
        else if(selected_tag == this.props.app_state.loc['1215']/* 'storefront' */){
            this.setState({selected_storefront_item: e5_id})
        }
        else if(selected_tag == this.props.app_state.loc['1216']/* 'bags' */){
            this.setState({selected_bag_item: e5_id})
        }
        else if(selected_tag == this.props.app_state.loc['1218']/* 'ends ☝️' */){
            this.setState({selected_end_item: e5_id})
        }
        else if(selected_tag == this.props.app_state.loc['1219']/* 'spends 🫰' */){
           this.setState({selected_spend_item: e5_id})
        }
        else if(selected_tag == this.props.app_state.loc['1201']/* 'mail' */){
            var _id = this.find_mail_object_from_convo_id(id)
            this.setState({selected_mail_item: _id})
        }

        if(this.props.screensize == 's'){
            this.open_view_object_bottomsheet()
        }

        if(this.props.app_state.visible_tabs != 'e' && type != 'bag' && type != 'mail'){
            this.add_link_to_tab(e5_id, id, selected_page, selected_tag)
        }
    }

    get_token_type(id, e5){
        var obj = this.get_item_in_array2(id+e5, this.get_all_sorted_objects(this.props.app_state.created_tokens))

        if(obj != null){
            if(obj['data'][0][3/* <3>token_type */] == 3){
                return this.props.app_state.loc['1218']/* 'ends ☝️' */
            }else{
                return this.props.app_state.loc['1219']/* 'spends 🫰' */
            }
        }
    }

    find_mail_object_from_convo_id(convo_id){
        var all_mail = this.get_all_mail()
        var object = all_mail.find(x => x['convo_id'] === convo_id);
        if(object == null) return;
        return object['id']
    }










    render_metrics_section(h){
        // console.log('homepage', 're-rendering metrics section...')
        return(
            <HomepageSidebar h={h} app_state={this.props.app_state} theme={this.props.theme} close_audio_pip={this.props.close_audio_pip.bind(this)} when_selected_e5_changed={this.props.when_selected_e5_changed.bind(this)} show_view_notification_log_bottomsheet={this.props.show_view_notification_log_bottomsheet.bind(this)} play_pause_from_stack={this.props.play_pause_from_stack.bind(this)} show_view_call_interface={this.props.show_view_call_interface.bind(this)} reload_end_spend_balance={this.props.reload_end_spend_balance.bind(this)} fetch_gas_figures={this.props.fetch_gas_figures.bind(this)} show_quick_send_bottomsheet={this.props.show_quick_send_bottomsheet.bind(this)}  notify={this.props.notify.bind(this)}
            />
        )
    }















    /* renders the specific element in the post or detail object */
    render_detail_item(item_id, object_data){
        var uploaded_data = {}
        if(item_id == '3' ||item_id == '8' || item_id == '7' || item_id == '8'|| item_id == '9' || item_id == '11' || item_id == '12' || item_id == '14') uploaded_data = this.props.app_state.uploaded_data
        return(
            <div>
                <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} uploaded_data={uploaded_data} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data} theme={this.props.theme} transactions_text={this.props.app_state.loc['2867']/* 'transactions' */}/>
            </div>
        )

    }

    format_account_balance_figure(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000_000){
            return number_with_commas(amount.toString())
        }else{
            var power = amount.toLocaleString('fullwide', {useGrouping:false}).length - 9
            return number_with_commas(amount.toLocaleString('fullwide', {useGrouping:false}).substring(0, 9)) +'e'+power
        }
        
    }

    calculate_bar_width(num){
        if(num == null) return '0%'
        var last_two_digits = num.toString().slice(0, 1)+'0';
        if(num > 10){
            last_two_digits = num.toString().slice(0, 2);
        }
        return last_two_digits+'%'
    }

    format_power_figure(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000_000){
            return 'e0'
        }
        else{
            var power = amount.toLocaleString('fullwide', {useGrouping:false}).length - 9
            return 'e'+(power+1)
        }
    }

    /* gets a formatted time diffrence from now to a given time */
    get_time_difference(time){
        var number_date = Math.round(parseInt(time));
        var now = Math.round(new Date().getTime()/1000);

        var diff = now - number_date;
        return this.get_time_diff(diff)
    }

    get_time_diff(diff){
        if(diff < 60){//less than 1 min
            var num = parseInt(diff)
            var s = num > 1 ? 's': '';
            return num+ this.props.app_state.loc['29']
        }
        else if(diff < 60*60){//less than 1 hour
            var num = Math.floor(diff/(60));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['30'] 
        }
        else if(diff < 60*60*24){//less than 24 hours
            var num = Math.floor(diff/(60*60));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['31'] + s;
        }
        else if(diff < 60*60*24*7){//less than 7 days
            var num = Math.floor(diff/(60*60*24));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['32'] + s;
        }
        else if(diff < 60*60*24*7*53){//less than 1 year
            var num = Math.floor(diff/(60*60*24*7));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['33'] + s;
        }
        else {//more than a year
            var num = Math.floor(diff/(60*60*24*7*53));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['34'] + s;
        }
    }

    format_proportion(proportion){
        return ((proportion/10**18) * 100)+'%';
    }


}




export default home_page;