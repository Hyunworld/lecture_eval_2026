import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from './users/users.service';
import { PostsService } from './posts/posts.service';
import { CurrentUser } from './common/decorators/current-user.decorator';
import { User } from './users/user.entity';

@Controller('user')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly postsService: PostsService,
  ) {}

  @UseGuards(AuthGuard('jwt'))
  @Get('myname')
  getMe(@CurrentUser() user: User) {
    return this.usersService.toPublic(user).name;
  }
}